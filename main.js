'use strict';

//Opening or closing side bar

const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function() {elementToggleFunc(sidebar); })

//Activating Filter Select and filtering options

const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-select-value]');
const filterBtn = document.querySelectorAll('[data-filter-btn]');

if (select && selectValue) {
    select.addEventListener('click', function () {elementToggleFunc(this); });

    for(let i = 0; i < selectItems.length; i++) {
        selectItems[i].addEventListener('click', function() {

            let selectedValue = this.innerText.toLowerCase();
            selectValue.innerText = this.innerText;
            elementToggleFunc(select);
            filterFunc(selectedValue);

        });
    }

    //Enabling filter button for larger screens
    let lastClickedBtn = filterBtn[0];

    for (let i = 0; i < filterBtn.length; i++) {
        filterBtn[i].addEventListener('click', function() {

            let selectedValue = this.innerText.toLowerCase();
            selectValue.innerText = this.innerText;
            filterFunc(selectedValue);

            lastClickedBtn.classList.remove('active');
            this.classList.add('active');
            lastClickedBtn = this;
        });
    }
}

const filterItems = document.querySelectorAll('[data-filter-item]');

const filterFunc = function (selectedValue) {
    for (let i = 0; i < filterItems.length; i++) {
        if (selectedValue == "all") {
            filterItems[i].classList.add('active');
        } else if (selectedValue == filterItems[i].dataset.category) {
            filterItems[i].classList.add('active');
        } else {
            filterItems[i].classList.remove('active');
        }
    }
}

/* Original portfolio filters are wired when their controls exist, so the rest of the
   portfolio can stay commented out without breaking navigation or the contact form. */

// Enabling Contact Form

const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

for(let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener('input', function () {
        if(form.checkValidity()) {
            formBtn.removeAttribute('disabled');
        } else { 
            formBtn.setAttribute('disabled', '');
        }
    })
}

// Enabling Page Navigation 

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

for(let i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener('click', function() {
        if (this.closest('a')) return;

        const page = Array.from(pages).find(function(candidate) {
            return candidate.dataset.page === this.innerText.trim().toLowerCase();
        }, this);

        if (!page) return;

        pages.forEach(function(candidate) {
            candidate.classList.toggle('active', candidate === page);
        });
        navigationLinks.forEach(function(link) {
            link.classList.toggle('active', link === this);
        }, this);
        window.scrollTo(0, 0);
    });
}

'use strict';

// Function to open the modal
const openModal = function(modalId) {
    const modalContainer = document.getElementById(modalId);
    modalContainer.classList.add('active');
    const overlay = modalContainer.querySelector('[data-overlay]');
    overlay.classList.add('active');
};

// Function to close the modal
const closeModal = function(modalContainer) {
    modalContainer.classList.remove('active');
    const overlay = modalContainer.querySelector('[data-overlay]');
    overlay.classList.remove('active');
};

// Event listeners for project items
const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault(); // Prevent default anchor behavior
        const modalId = this.getAttribute('data-modal-trigger');
        openModal(modalId);
    });
});

// Event listener for closing the modal
const modalCloseBtns = document.querySelectorAll('[data-modal-close-btn]');
modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const modalContainer = this.closest('.modal-container');
        closeModal(modalContainer);
    });
});

// Event listener for overlay click to close modal
const overlays = document.querySelectorAll('[data-overlay]');
overlays.forEach(overlay => {
    overlay.addEventListener('click', function() {
        const modalContainer = this.closest('.modal-container');
        closeModal(modalContainer);
    });
});

function loadQuartoBlog(htmlFile) {
  const container = document.getElementById('quarto-blog-content');
  const blogList = document.querySelector('.blog-posts-list');
  const frame = document.createElement('iframe');
  frame.src = htmlFile;
  frame.title = 'Blog post';
  frame.style.cssText = 'width:100%;height:600px;border:none;';

  const backButton = document.createElement('button');
  backButton.type = 'button';
  backButton.textContent = 'Back to Blog List';
  backButton.style.marginTop = '1em';
  backButton.addEventListener('click', showBlogList);

  container.replaceChildren(frame, backButton);
  container.style.display = 'block';
  blogList.style.display = 'none';
}

function showBlogList() {
  document.getElementById('quarto-blog-content').style.display = 'none';
  document.querySelector('.blog-posts-list').style.display = 'block';
}

function renderBlogPosts() {
  const posts = window.blogPosts;
  if (!Array.isArray(posts)) {
    throw new Error('Blog post data is missing or invalid.');
  }
  const requiredFields = ['title', 'category', 'date', 'displayDate', 'excerpt', 'article'];
  if (posts.some(function(post) {
    return !post || requiredFields.some(function(field) {
      return typeof post[field] !== 'string';
    });
  })) {
    throw new Error('A blog post is missing required fields.');
  }

  document.querySelectorAll('.blog-posts-list').forEach(function(list) {
    list.replaceChildren();
    posts.forEach(function(post) {
      const item = document.createElement('li');
      item.className = 'blog-post-item';

      const link = document.createElement('a');
      link.href = post.article;
      link.addEventListener('click', function(event) {
        event.preventDefault();
        loadQuartoBlog(post.article);
      });

      if (typeof post.image === 'string' && post.image) {
        const figure = document.createElement('figure');
        figure.className = 'blog-banner-box';
        const image = document.createElement('img');
        image.src = post.image;
        image.alt = post.title;
        image.loading = 'lazy';
        figure.appendChild(image);
        link.appendChild(figure);
      }

      const content = document.createElement('div');
      content.className = 'blog-content';

      const meta = document.createElement('div');
      meta.className = 'blog-meta';
      const category = document.createElement('p');
      category.className = 'blog-category';
      category.textContent = post.category;
      const dot = document.createElement('span');
      dot.className = 'dot';
      const date = document.createElement('time');
      date.dateTime = post.date;
      date.textContent = post.displayDate;
      meta.append(category, dot, date);

      const title = document.createElement('h3');
      title.className = 'h3 blog-item-title';
      title.textContent = post.title;
      const excerpt = document.createElement('p');
      excerpt.className = 'blog-text';
      excerpt.textContent = post.excerpt;
      content.append(meta, title, excerpt);
      link.appendChild(content);
      item.appendChild(link);
      list.appendChild(item);
    });
  });

  document.querySelectorAll('[data-blog-post-title]').forEach(function(link) {
    const post = posts.find(function(candidate) {
      return candidate.title === link.dataset.blogPostTitle;
    });
    if (post) link.href = post.article;
  });
}

function loadBlogPosts() {
  if (window.location.protocol === 'file:') {
    renderBlogPosts();
    return;
  }

  fetch('Blog/posts.json')
    .then(function(response) {
      if (!response.ok) {
        throw new Error('Blog post request failed with status ' + response.status + '.');
      }
      return response.json();
    })
    .then(function(posts) {
      window.blogPosts = posts;
      renderBlogPosts();
    })
    .catch(function(error) {
      document.querySelectorAll('.blog-posts-list').forEach(function(list) {
        const message = document.createElement('li');
        message.className = 'blog-post-error';
        message.setAttribute('role', 'alert');
        message.textContent = 'Blog posts could not be loaded. Please try again later.';
        list.replaceChildren(message);
      });
      console.error('Unable to load the published blog posts.', error);
    });
}

loadBlogPosts();
