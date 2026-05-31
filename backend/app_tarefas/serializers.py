from rest_framework import serializers
from .models import Grupo, Tarefa, Meta, Sonho

class GrupoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Grupo
        fields = '__all__'

class TarefaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tarefa
        fields = '__all__'

class MetaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Meta
        fields = '__all__'

class SonhoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sonho
        fields = '__all__'