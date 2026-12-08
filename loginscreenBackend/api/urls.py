from django.urls import path
from . views import list_users, register_user, login_user, update_user, delete_user, current_user

app_name = "api"

urlpatterns = [
    path('list/', list_users, name='list_users'),
    path('register/', register_user, name='register_user'),
    path('login/', login_user, name='login_user'),
    path('users/<int:user_id>/', update_user, name='update_user'),
    path('users/<int:user_id>/delete/', delete_user, name='delete_user'),
    path('me/', current_user, name='current_user'),
]