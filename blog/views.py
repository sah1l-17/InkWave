from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.db import connection
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib import messages
from django.core.paginator import Paginator
from .models import Blog, Comment
from .forms import CustomUserCreationForm, BlogForm, CommentForm
import json

def home(request):
    search_query = request.GET.get('search', '')
    tag_filter = request.GET.get('tag', '')
    
    if search_query:
        # VULNERABILITY: SQL Injection - Using raw SQL without parameterization
        with connection.cursor() as cursor:
            # Intentionally vulnerable query - DO NOT USE IN PRODUCTION
            query = f"SELECT * FROM blog_blog WHERE title LIKE '%{search_query}%' ORDER BY created_at DESC"
            cursor.execute(query)
            columns = [col[0] for col in cursor.description]
            blog_data = [dict(zip(columns, row)) for row in cursor.fetchall()]
            
            # Convert to Blog objects for template compatibility
            blogs = []
            for data in blog_data:
                try:
                    blog = Blog.objects.get(id=data['id'])
                    blogs.append(blog)
                except Blog.DoesNotExist:
                    continue
    else:
        blogs = Blog.objects.all()
    
    if tag_filter:
        blogs = [blog for blog in blogs if tag_filter.lower() in [tag.lower() for tag in blog.get_tags_list()]]
    
    # Pagination
    paginator = Paginator(blogs, 9)  # Show 9 blogs per page
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    # Get all unique tags for the filter dropdown
    all_tags = set()
    for blog in Blog.objects.all():
        all_tags.update(blog.get_tags_list())
    
    context = {
        'page_obj': page_obj,
        'blogs': page_obj,
        'search_query': search_query,
        'tag_filter': tag_filter,
        'all_tags': sorted(all_tags),
    }
    return render(request, 'blog/home.html', context)

def blog_detail(request, pk):
    blog = get_object_or_404(Blog, pk=pk)
    comments = blog.comments.all()
    
    if request.method == 'POST':
        if request.user.is_authenticated:
            form = CommentForm(request.POST)
            if form.is_valid():
                comment = form.save(commit=False)
                comment.blog = blog
                comment.author = request.user
                comment.save()
                messages.success(request, 'Comment added successfully!')
                return redirect('blog_detail', pk=pk)
        else:
            messages.error(request, 'You must be logged in to comment.')
            return redirect('login')
    else:
        form = CommentForm()
    
    context = {
        'blog': blog,
        'comments': comments,
        'form': form,
    }
    return render(request, 'blog/blog_detail.html', context)

@login_required
def create_blog(request):
    if request.method == 'POST':
        form = BlogForm(request.POST)
        if form.is_valid():
            blog = form.save(commit=False)
            blog.author = request.user
            blog.save()
            messages.success(request, 'Blog post created successfully!')
            return redirect('blog_detail', pk=blog.pk)
    else:
        form = BlogForm()
    
    return render(request, 'blog/create_blog.html', {'form': form})

@login_required
def edit_blog(request, pk):
    blog = get_object_or_404(Blog, pk=pk)
    
    # Check if user is the author
    if blog.author != request.user:
        messages.error(request, 'You can only edit your own blog posts.')
        return redirect('blog_detail', pk=pk)
    
    if request.method == 'POST':
        form = BlogForm(request.POST, instance=blog)
        if form.is_valid():
            form.save()
            messages.success(request, 'Blog post updated successfully!')
            return redirect('blog_detail', pk=blog.pk)
    else:
        form = BlogForm(instance=blog)
    
    return render(request, 'blog/edit_blog.html', {'form': form, 'blog': blog})

@login_required
def delete_blog(request, pk):
    blog = get_object_or_404(Blog, pk=pk)
    
    # Check if user is the author
    if blog.author != request.user:
        messages.error(request, 'You can only delete your own blog posts.')
        return redirect('blog_detail', pk=pk)
    
    if request.method == 'POST':
        blog.delete()
        messages.success(request, 'Blog post deleted successfully!')
        return redirect('profile', username=request.user.username)
    
    return render(request, 'blog/delete_blog.html', {'blog': blog})

def profile(request, username):
    user = get_object_or_404(User, username=username)
    blogs = Blog.objects.filter(author=user)
    
    # Pagination for profile blogs
    paginator = Paginator(blogs, 6)  # Show 6 blogs per page
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context = {
        'profile_user': user,
        'blogs': page_obj,
        'page_obj': page_obj,
        'is_own_profile': request.user == user,
    }
    return render(request, 'blog/profile.html', context)

def signup(request):
    if request.method == 'POST':
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            messages.success(request, 'Account created successfully! Welcome to VulnaBlog!')
            return redirect('home')
    else:
        form = CustomUserCreationForm()
    
    return render(request, 'registration/signup.html', {'form': form})

# VULNERABILITY: CORS Misconfiguration - API endpoint with permissive CORS
@csrf_exempt
def api_blogs(request):
    if request.method == 'GET':
        blogs = Blog.objects.all()[:20]  # Limit to 20 for performance
        blog_data = []
        for blog in blogs:
            blog_data.append({
                'id': blog.id,
                'title': blog.title,
                'content': blog.content[:200] + '...' if len(blog.content) > 200 else blog.content,
                'author': blog.author.username,
                'author_email': blog.author.email,  # Vulnerability: Exposing email
                'tags': blog.get_tags_list(),
                'created_at': blog.created_at.isoformat(),
                'comment_count': blog.comments.count(),
            })
        
        response = JsonResponse({'blogs': blog_data, 'total': len(blog_data)})
        # Intentionally vulnerable CORS headers
        response['Access-Control-Allow-Origin'] = '*'
        response['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE'
        response['Access-Control-Allow-Headers'] = '*'
        response['Access-Control-Allow-Credentials'] = 'true'
        
        return response
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

def about(request):
    return render(request, 'blog/about.html')
