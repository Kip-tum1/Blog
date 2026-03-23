import one from "../assets/1.jpg";
import two from "../assets/2.jpg"
import three from "../assets/3.jpg"

import './Sample.css';
const projects = [
    {
        id: '1',
        image: one,
        slug: 'welcome-to-inkwell',
        title: 'Welcome to Inkwell',
        excerpt: 'A place where ideas breathe and stories find their wings. Start your writing journey here.', content: 'Welcome to Inkwell — a modern blog platform built with Django and React.\n\nThis is a demo post showing you what the platform looks like. Connect to a running Django backend to see real data, create accounts, write posts, and engage with the community.\n\nFeatures include:\n• JWT Authentication (login, register, password reset)\n• Create, edit, and delete posts\n• Markdown-friendly content\n• Tagging and search\n• Like and comment on posts\n• Author profiles\n\nGet started by clicking "Write" in the navigation, or browse the posts below.',
        author: { username: 'inkwell', first_name: 'Ink', last_name: 'Well', profile: {} },
        tags: 
        [{ id: 1,
            name: 'Welcome',
            slug: 'welcome' }],
        like_count: 42,
        comment_count: 7, 
        is_liked: false,
        status: 'published',
        created_at: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    { 
        id: '3',
        image:two,
        slug: 'building-with-django-rest',
        title: 'Building APIs with Django REST Framework',
        excerpt: 'DRF makes building robust, authenticated APIs surprisingly painless. Here is how we built this app.',
        content: 'Django REST Framework is a powerful toolkit for building Web APIs on top of Django.\n\nIn this post we walk through how Inkwell was built — JWT auth, custom serializers, permissions, and pagination.\n\nKey concepts:\n• TokenObtainPairView for login\n• IsAuthenticatedOrReadOnly permissions\n• Nested serializers for author profiles\n• Custom toggle_like endpoint\n\nThe full source code is included with this project.',
        author: { username: 'devara', first_name: 'Dev', last_name: 'Ara', profile: {} },
        tags:[{ id: 4, name: 'Django', slug: 'django' }, { id: 5, name: 'React', slug: 'react' }],
        like_count: 31,
        comment_count: 9,
        is_liked: false,
        status: 'published',
        created_at:new Date(Date.now() - 86400000 * 8).toISOString() 
    },
    {
        id: '2',
        image: three,
        slug: 'the-art-of-slow-mornings',
        title: 'The Art of Slow Mornings',
        excerpt: 'There is a particular kind of magic in the pause before the world demands your attention.',
        content: 'There is a particular kind of magic in the pause before the world demands your attention.\n\nSlow mornings are not about being unproductive. They are about being intentional. About making space for the self before the noise begins.\n\nStart with coffee, unhurried. Let the kettle speak before you do.',
        author: { username: 'elara', first_name: 'Elara', last_name: 'Moon', profile: {} },
        tags: [{ id: 2, name: 'Life', slug: 'life' }, { id: 3, name: 'Mindfulness', slug: 'mindfulness' }],
        like_count: 18,
        comment_count: 3,
        is_liked: false,
        status: 'published',
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
    },
]

function Sample(){
    return (
    <section>
      <div>        
        <div>
          <h2>Featured Projects</h2>
          <p>A selection of my recent work — hover to see the GitHub repository</p>
        </div>

        <div>
            {projects.map((project) => (
                <div key={project.id}>
                    <div>
                        <img  src={project.image}  alt={project.title} />         
                    <div/>
                    <div>
                        <a href={project.githubUrl}   target="_blank"  rel="noopener noreferrer">
                            <svg  className="w-5 h-5" fill="currentColor"  viewBox="0 0 24 24"  aria-hidden="true">
                              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                            View on GitHub
                        </a>
                    </div>
                </div>
                <div>
                    <h3>{project.title}</h3>                
                    <p>{project.description}  </p>               
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

}
export default Sample;
 