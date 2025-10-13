package vn.edu.usth.libmanager.model

import kotlinx.serialization.Serializable

@Serializable
data class AuthUser(
    val id: String,
    val fullname: String,
    val email: String
)