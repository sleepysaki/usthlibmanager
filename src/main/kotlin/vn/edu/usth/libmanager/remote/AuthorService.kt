package com.exemple.usthlibraryfrontend.remote

import com.exemple.usthlibraryfrontend.model.Author
import retrofit2.Response
import retrofit2.http.*

interface AuthorService {

    @GET("authors")
    suspend fun getAllAuthors(): Response<List<Author>>

    @GET("authors/{id}")
    suspend fun getAuthorById(@Path("id") id: Int): Response<Author>

    @POST("authors")
    suspend fun createAuthor(@Body author: Author): Response<Author>

    @PUT("authors/{id}")
    suspend fun updateAuthor(@Path("id") id: Int, @Body author: Author): Response<Unit>

    @DELETE("authors/{id}")
    suspend fun deleteAuthor(@Path("id") id: Int): Response<Unit>
}
