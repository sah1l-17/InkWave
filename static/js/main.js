// Main JavaScript file for VulnaBlog

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu")
  menu.classList.toggle("hidden")
}

// Auto-hide messages after 5 seconds
document.addEventListener("DOMContentLoaded", () => {
  const messages = document.querySelectorAll(".alert")
  messages.forEach((message) => {
    setTimeout(() => {
      message.style.opacity = "0"
      setTimeout(() => {
        message.remove()
      }, 300)
    }, 5000)
  })
})

// Form validation
function validateForm(formId) {
  const form = document.getElementById(formId)
  if (!form) return true

  const requiredFields = form.querySelectorAll("[required]")
  let isValid = true

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      field.classList.add("border-red-500")
      isValid = false
    } else {
      field.classList.remove("border-red-500")
    }
  })

  return isValid
}

// Character counter for textareas
document.addEventListener("DOMContentLoaded", () => {
  const textareas = document.querySelectorAll("textarea")
  textareas.forEach((textarea) => {
    const maxLength = textarea.getAttribute("maxlength")
    if (maxLength) {
      const counter = document.createElement("div")
      counter.className = "text-sm text-gray-400 mt-1 text-right"
      counter.textContent = `0 / ${maxLength}`
      textarea.parentNode.appendChild(counter)

      textarea.addEventListener("input", () => {
        const currentLength = textarea.value.length
        counter.textContent = `${currentLength} / ${maxLength}`

        if (currentLength > maxLength * 0.9) {
          counter.classList.add("text-yellow-400")
        } else {
          counter.classList.remove("text-yellow-400")
        }
      })
    }
  })
})

// Smooth scroll for anchor links
document.addEventListener("DOMContentLoaded", () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})
