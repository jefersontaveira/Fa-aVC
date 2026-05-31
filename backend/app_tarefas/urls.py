from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import GrupoViewSet, TarefaViewSet, MetaViewSet, SonhoViewSet

# O DefaultRouter cria automaticamente as rotas para o nosso CRUD
router = DefaultRouter()
router.register(r'grupos', GrupoViewSet)
router.register(r'tarefas', TarefaViewSet)
router.register(r'metas', MetaViewSet)
router.register(r'sonhos', SonhoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]