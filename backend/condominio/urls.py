from django.urls import path, include
from rest_framework import routers
from .views import (Casa_View, RolViewSet, PerfilViewSet, AreaComunViewSet, MascotaViewSet,
                    ConfiguracionGeneralViewSet, ReservaViewSet, IncidenteViewSet, InvitacionViewSet,
                    ComunicadoViewSet, ExpensasViewSet, login_view, logout_view, user_view)
from .auth_views import simple_login
from rest_framework.documentation import include_docs_urls


router = routers.DefaultRouter()
router.register(r'casas', Casa_View, basename='casa')
router.register(r'roles', RolViewSet, basename='rol')
router.register(r'perfiles', PerfilViewSet, basename='perfil')
router.register(r'areas-comunes', AreaComunViewSet, basename='areacomun')
router.register(r'mascotas', MascotaViewSet, basename='mascota')
router.register(r'config', ConfiguracionGeneralViewSet, basename='config')
router.register(r'reservas', ReservaViewSet, basename='reserva')
router.register(r'incidentes', IncidenteViewSet, basename='incidente')
router.register(r'invitaciones', InvitacionViewSet, basename='invitacion')
router.register(r'comunicados', ComunicadoViewSet, basename='comunicado')
router.register(r'expensas', ExpensasViewSet, basename='expensas')



urlpatterns = [
    path("", include(router.urls)),
    path('auth/', include('rest_framework.urls', namespace='rest_framework')),
    # path('auth/login/', simple_login, name='simple_login'),  # Comentado - usando la del urls principal
    path('auth/logout/', logout_view, name='logout'),
    path('auth/user/', user_view, name='user'),
]
