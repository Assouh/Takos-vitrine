{
    'name': 'Takos Africa Website',
    'version': '17.0.1.0.0',
    'category': 'Website',
    'summary': 'Site vitrine Takos Africa',
    'depends': ['website', 'website_blog', 'website_mail'],
    'data': [
        'views/templates.xml',
        'views/pages.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'takos_website/static/src/css/animations.css',
            'takos_website/static/src/css/custom.css',
            'takos_website/static/src/js/animations.js',
        ],
    },
    'installable': True,
    'application': True,
}
