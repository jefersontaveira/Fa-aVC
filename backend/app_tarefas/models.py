from django.db import models
from datetime import date


class Grupo(models.Model):
    nome = models.CharField(max_length=100)

    def __str__(self):
        return self.nome


class Tarefa(models.Model):
    OPCOES_REPETICAO = [
        ('N', 'Não repetir'),
        ('D', 'Diariamente'),
        ('S', 'Semanalmente'),
        ('M', 'Mensalmente'),
    ]

    titulo = models.CharField(max_length=200)
    grupo = models.ForeignKey(Grupo, on_delete=models.CASCADE, null=True, blank=True, related_name='tarefas')
    concluida = models.BooleanField(default=False)
    data_prazo = models.DateField(null=True, blank=True)
    repeticao = models.CharField(max_length=1, choices=OPCOES_REPETICAO, default='N')
    data = models.DateField(default=date.today)

    def __str__(self):
        return self.titulo


class Meta(models.Model):
    titulo = models.CharField(max_length=200)
    valor_objetivo = models.DecimalField(max_digits=10, decimal_places=2)
    valor_atual = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    data_inicio = models.DateField(auto_now_add=True)
    data_atualizacao = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.titulo} - Progresso: R${self.valor_atual} / R${self.valor_objetivo}"


class Sonho(models.Model):
    titulo = models.CharField(max_length=200)
    descricao = models.TextField(blank=True)
    data_inicio = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.titulo
