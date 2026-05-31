from rest_framework import viewsets
from .models import Grupo, Tarefa, Meta, Sonho
from .serializers import GrupoSerializer, TarefaSerializer, MetaSerializer, SonhoSerializer

class GrupoViewSet(viewsets.ModelViewSet):
    queryset = Grupo.objects.all()
    serializer_class = GrupoSerializer

class TarefaViewSet(viewsets.ModelViewSet):
    queryset = Tarefa.objects.all()
    serializer_class = TarefaSerializer

class MetaViewSet(viewsets.ModelViewSet):
    queryset = Meta.objects.all()
    serializer_class = MetaSerializer

class SonhoViewSet(viewsets.ModelViewSet):
    queryset = Sonho.objects.all()
    serializer_class = SonhoSerializer