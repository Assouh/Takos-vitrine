from odoo import http
from odoo.http import request


class TakosWebsite(http.Controller):

    @http.route('/', type='http', auth='public', website=True)
    def homepage(self, **kwargs):
        return request.render('takos_website.homepage')

    @http.route('/services', type='http', auth='public', website=True)
    def services(self, **kwargs):
        services_data = [
            {
                'title': 'Installation Solaire',
                'description': 'Solutions photovoltaïques complètes',
                'icon': 'fa-solar-panel',
                'image': '/takos_website/static/src/img/solar-panel-installation-cameroon.jpg'
            },
            {
                'title': 'Pompage Solaire',
                'description': 'Systèmes de pompage eau solaire',
                'icon': 'fa-water',
                'image': '/takos_website/static/src/img/solar-water-pump-africa.jpg'
            },
            {
                'title': 'Construction & Architecture',
                'description': 'Bâtiments éco-responsables',
                'icon': 'fa-building',
                'image': '/takos_website/static/src/img/modern-residential-building-architecture-cameroon.jpg'
            },
            {
                'title': 'Électricité Industrielle',
                'description': 'Infrastructure électrique complète',
                'icon': 'fa-bolt',
                'image': '/takos_website/static/src/img/industrial-electrical-infrastructure-cameroon.jpg'
            },
        ]
        return request.render('takos_website.services_page', {
            'services': services_data
        })

    @http.route('/portfolios', type='http', auth='public', website=True)
    def portfolios(self, **kwargs):
        projects = [
            {
                'title': 'Installation Solaire Communautaire',
                'category': 'Énergie Solaire',
                'image': '/takos_website/static/src/img/solar-installation-community-center-cameroon.jpg',
                'description': 'Projet de 50kW pour centre communautaire'
            },
            {
                'title': 'Maison Éco-responsable',
                'category': 'Construction',
                'image': '/takos_website/static/src/img/modern-eco-wood-house-africa.jpg',
                'description': 'Construction durable en bois'
            },
            {
                'title': 'Pompage Solaire Rural',
                'category': 'Eau & Énergie',
                'image': '/takos_website/static/src/img/water-pump-solar-rural-cameroon.jpg',
                'description': 'Système de pompage pour village'
            },
        ]
        return request.render('takos_website.portfolio_page', {
            'projects': projects
        })

    @http.route('/contact', type='http', auth='public', website=True, methods=['GET', 'POST'])
    def contact(self, **post):
        if post:
            # Traitement du formulaire
            request.env['mail.mail'].sudo().create({
                'email_from': post.get('email'),
                'email_to': 'contact@takos-africa.com',
                'subject': f"Contact: {post.get('subject', 'Nouveau message')}",
                'body_html': f"""
                    <p><strong>Nom:</strong> {post.get('name')}</p>
                    <p><strong>Email:</strong> {post.get('email')}</p>
                    <p><strong>Téléphone:</strong> {post.get('phone', 'N/A')}</p>
                    <p><strong>Message:</strong></p>
                    <p>{post.get('message')}</p>
                """,
            })
            return request.render('takos_website.contact_thanks')

        return request.render('takos_website.contact_page')

    @http.route('/newsletter/subscribe', type='json', auth='public', website=True)
    def newsletter_subscribe(self, email, **kwargs):
        """API pour inscription newsletter"""
        try:
            # Créer un contact dans Odoo
            partner = request.env['res.partner'].sudo().create({
                'name': email.split('@')[0],
                'email': email,
                'is_company': False,
            })
            return {'success': True, 'message': 'Inscription réussie!'}
        except Exception as e:
            return {'success': False, 'message': str(e)}