# backend/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("api/auth/", include("authentication.urls")),
    path('admin/', admin.site.urls),
    path('api/', include('attendance_app.urls')),  # Your app's API URLs
    path('', include('attendance_app.urls')),  # This will include the root URL from your app
]
