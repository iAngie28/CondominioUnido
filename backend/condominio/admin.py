from django.contrib import admin
from django.apps import apps

# Obtiene la app actual (usa el nombre real de tu app, por ejemplo 'condominio')
app = apps.get_app_config('condominio')

for model_name, model in app.models.items():
    try:
        admin.site.register(model)
    except admin.sites.AlreadyRegistered:
        # Si ya estaba registrado, lo ignoramos
        pass
