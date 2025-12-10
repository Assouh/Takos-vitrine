from odoo import http
from odoo.http import request

class TakosWebsite(http.Controller):
    
    @http.route('/', type='http', auth='public', website=True)
    def homepage(self, **kwargs):
        return request.render('takos_website.homepage')
    
    @http.route('/services', type='http', auth='public', website=True)
    def services(self, **kwargs):
        return request.render('takos_website.services_page')
    
    @http.route('/contact', type='http', auth='public', website=True)
    def contact(self, **kwargs):
        return request.render('takos_website.contact_page')
