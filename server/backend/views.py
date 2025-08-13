from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from .models import Attendance, User
import os
import speech_recognition as sr

def process_voice(file_path):
    recognizer = sr.Recognizer()
    with sr.AudioFile(file_path) as source:
        audio = recognizer.record(source)
    try:
        return recognizer.recognize_google(audio).lower()
    except sr.UnknownValueError:
        return None

def mark_attendance(request):
    if request.method == 'POST' and request.FILES.get('audio'):
        audio_file = request.FILES['audio']
        file_path = os.path.join('media/voice_attendance/', audio_file.name)
        
        # Save file
        with open(file_path, 'wb+') as destination:
            for chunk in audio_file.chunks():
                destination.write(chunk)

        # Process voice recognition
        recognized_text = process_voice(file_path)
        if recognized_text:
            user = User.objects.filter(username__iexact=recognized_text).first()
            if user:
                Attendance.objects.create(user=user, voice_recording=file_path)
                return JsonResponse({"message": "Attendance marked successfully!"})
            return JsonResponse({"error": "User not found"}, status=400)
        return JsonResponse({"error": "Could not recognize speech"}, status=400)
