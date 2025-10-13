package vn.edu.usth.libmanager.remote

import vn.edu.usth.libmanager.model.AuthUser
import kotlinx.serialization.Serializable

@Serializable
data class LoginRequest(val email: String, val password: String)

@Serializable
data class LoginResponse(val message: String, val token: String? = null, val user: AuthUser? = null)

@Serializable
data class RegisterRequest(val fullname: String, val email: String, val password: String)

@Serializable
data class RegisterResponse(val message: String, val user: AuthUser? = null)
