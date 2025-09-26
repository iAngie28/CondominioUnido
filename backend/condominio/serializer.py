# serializers.py
from rest_framework import serializers
from .models import (
    Rol,
    Casa,
    Perfil,
    AreaComun,
    Mascota,
    ConfiguracionGeneral,
    Reserva,
    Incidente,
    Invitacion,
    Comunicado,
    Expensas,
)

class CasaSerial(serializers.ModelSerializer):
    class Meta:
        model = Casa
        # fields = ('id', 'codigo', 'familia','estado', 'area_m2')
        fields = '__all__'


class RolSerial(serializers.ModelSerializer):
    class Meta:
        model = Rol
        fields = '__all__'


class PerfilSerial(serializers.ModelSerializer):
    class Meta:
        model = Perfil
        fields = '__all__'


class AreaComunSerial(serializers.ModelSerializer):
    class Meta:
        model = AreaComun
        fields = '__all__'


class MascotaSerial(serializers.ModelSerializer):
    class Meta:
        model = Mascota
        fields = '__all__'


class ConfiguracionGeneralSerial(serializers.ModelSerializer):
    class Meta:
        model = ConfiguracionGeneral
        fields = '__all__'


class ReservaSerial(serializers.ModelSerializer):
    class Meta:
        model = Reserva
        fields = '__all__'


class IncidenteSerial(serializers.ModelSerializer):
    class Meta:
        model = Incidente
        fields = '__all__'


class InvitacionSerial(serializers.ModelSerializer):
    class Meta:
        model = Invitacion
        fields = '__all__'


class ComunicadoSerial(serializers.ModelSerializer):
    class Meta:
        model = Comunicado
        fields = '__all__'


class ExpensasSerial(serializers.ModelSerializer):
    class Meta:
        model = Expensas
        fields = '__all__'
