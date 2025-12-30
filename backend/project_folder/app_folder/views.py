from django.shortcuts import render
from django.http import HttpResponse 
from django.http import JsonResponse
import json
from .models import Entry
# Create your views here.
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt

    


def save_data(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            name = data.get("name")
            mobile = data.get("mobile")

            if not name or not mobile:
                return JsonResponse({
                    "status": 400,
                    "message": "Name and mobile required"
                }, status=400)

            # Insert data into database
            Entry.objects.create(name=name, mobile=mobile)

            return JsonResponse({
                "status": 200,
                "message": "Data saved successfully"
            })

        except json.JSONDecodeError:
            return JsonResponse({
                "status": 400,
                "message": "Invalid JSON"
            }, status=400)

    return JsonResponse({
        "status": 405,
        "message": "Invalid request"
    }, status=405)