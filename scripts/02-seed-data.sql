-- Insert sample users
INSERT INTO users (name, email, password_hash) VALUES
('Alice Johnson', 'alice@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm'), -- password: password123
('Bob Smith', 'bob@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm'),
('Carol Davis', 'carol@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm')
ON CONFLICT (email) DO NOTHING;

-- Insert sample tags
INSERT INTO tags (name) VALUES
('Technology'),
('Web Development'),
('JavaScript'),
('React'),
('Next.js'),
('Tutorial'),
('Tips'),
('Beginner'),
('Advanced')
ON CONFLICT (name) DO NOTHING;

-- Insert sample blog posts
WITH user_ids AS (
    SELECT id, email FROM users WHERE email IN ('alice@example.com', 'bob@example.com', 'carol@example.com')
),
blog_inserts AS (
    INSERT INTO blogs (title, content, author_id) 
    SELECT 
        'Getting Started with Next.js 15',
        'Next.js 15 brings exciting new features that make building React applications even more enjoyable. In this comprehensive guide, we''ll explore the latest updates and how they can improve your development workflow.

The new App Router has revolutionized how we think about routing in Next.js applications. With its file-based routing system, creating complex navigation structures has never been easier.

Server Components are another game-changer, allowing us to render components on the server and send only the necessary HTML to the client. This results in faster load times and better SEO performance.

Let''s dive into some practical examples and see how these features work together to create amazing web experiences.',
        (SELECT id FROM user_ids WHERE email = 'alice@example.com')
    UNION ALL
    SELECT 
        'The Future of Web Development',
        'Web development is evolving at an unprecedented pace. From the rise of AI-powered development tools to the increasing importance of web performance, developers need to stay ahead of the curve.

Modern frameworks like React, Vue, and Svelte are pushing the boundaries of what''s possible in the browser. Meanwhile, tools like Vite and Turbopack are making development faster and more efficient than ever before.

The JAMstack architecture has gained significant traction, offering developers a way to build fast, secure, and scalable websites. By pre-building pages and serving them from a CDN, we can achieve incredible performance gains.

As we look to the future, technologies like WebAssembly and Progressive Web Apps will continue to blur the lines between web and native applications.',
        (SELECT id FROM user_ids WHERE email = 'bob@example.com')
    UNION ALL
    SELECT 
        'Building Responsive UIs with Tailwind CSS',
        'Tailwind CSS has transformed how we approach styling in modern web applications. Its utility-first approach allows for rapid prototyping and consistent design systems.

One of the biggest advantages of Tailwind is its responsive design capabilities. With simple prefixes like sm:, md:, and lg:, you can create layouts that work beautifully across all device sizes.

The framework''s component-friendly nature makes it perfect for React applications. You can easily create reusable components while maintaining the flexibility to customize styles as needed.

Dark mode support is built right in, making it trivial to implement theme switching in your applications. The purge feature ensures that your final CSS bundle only includes the styles you actually use.',
        (SELECT id FROM user_ids WHERE email = 'carol@example.com')
    RETURNING id, title
)
SELECT * FROM blog_inserts;

-- Link blogs with tags
WITH blog_data AS (
    SELECT b.id as blog_id, b.title, t.id as tag_id, t.name as tag_name
    FROM blogs b
    CROSS JOIN tags t
    WHERE 
        (b.title LIKE '%Next.js%' AND t.name IN ('Technology', 'Web Development', 'JavaScript', 'React', 'Next.js', 'Tutorial'))
        OR (b.title LIKE '%Future%' AND t.name IN ('Technology', 'Web Development', 'Advanced'))
        OR (b.title LIKE '%Tailwind%' AND t.name IN ('Technology', 'Web Development', 'Tutorial', 'Tips'))
)
INSERT INTO blog_tags (blog_id, tag_id)
SELECT DISTINCT blog_id, tag_id FROM blog_data
ON CONFLICT DO NOTHING;

-- Insert sample comments
WITH blog_user_data AS (
    SELECT 
        b.id as blog_id,
        u.id as user_id,
        b.title,
        u.name
    FROM blogs b
    CROSS JOIN users u
    WHERE u.email != (
        SELECT u2.email FROM users u2 
        JOIN blogs b2 ON u2.id = b2.author_id 
        WHERE b2.id = b.id
    )
)
INSERT INTO comments (blog_id, author_id, content)
SELECT 
    blog_id,
    user_id,
    CASE 
        WHEN title LIKE '%Next.js%' THEN 'Great tutorial! Next.js 15 really does make development so much smoother. Thanks for sharing these insights!'
        WHEN title LIKE '%Future%' THEN 'Fascinating perspective on where web development is heading. The JAMstack approach has been a game-changer for our team.'
        WHEN title LIKE '%Tailwind%' THEN 'Tailwind CSS is amazing! The utility-first approach took some getting used to, but now I can''t imagine building UIs without it.'
    END
FROM blog_user_data
WHERE blog_id IS NOT NULL
LIMIT 6;
