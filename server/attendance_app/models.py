from django.db import models
from django.utils import timezone

class Attendance(models.Model):
    name = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)

    voice_file = models.FileField(upload_to='voice_files/', null=True, blank=True)

    def __str__(self):
        return self.name
