{
    'name': 'Takos Africa Website',
    'version': '17.0.1.0.0',
    'category': 'Website',
    'summary': 'Site vitrine Takos Africa - Énergie solaire et construction',
    'description': """
        Site web professionnel pour Takos Africa
        - Pages: Accueil, Services, Portfolio, Blog, Contact
        - Design moderne avec animations
        - Multilingue (FR/EN)
        - Formulaire de contact et newsletter
    """,
    'author': 'Takos Africa',
    'website': 'https://www.takos-africa.com',
    'depends': [
        'website',
        'website_blog',
        'website_mail',
        'portal',
    ],
    'data': [
        'views/assets.xml',
        'views/templates.xml',
        'views/pages.xml',
        'views/snippets.xml',
        'data/blog_posts.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'takos_website/static/src/css/animations.css',
            'takos_website/static/src/css/custom.css',
            'takos_website/static/src/js/animations.js',
            'takos_website/static/src/js/main.js',
        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
}