package com.exemple.usthlibraryfrontend.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.exemple.usthlibraryfrontend.data.repository.AuthorRepository
import com.exemple.usthlibraryfrontend.model.Author
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

class AuthorViewModel(private val repository: AuthorRepository) : ViewModel() {

    private val _authors = MutableStateFlow<List<Author>>(emptyList())
    val authors: StateFlow<List<Author>> = _authors

    private val _selectedAuthor = MutableStateFlow<Author?>(null)
    val selectedAuthor: StateFlow<Author?> = _selectedAuthor

    fun loadAuthors() {
        viewModelScope.launch {
            _authors.value = repository.fetchAllAuthors() ?: emptyList()
        }
    }

    fun loadAuthorById(id: Int) {
        viewModelScope.launch {
            _selectedAuthor.value = repository.fetchAuthorById(id)
        }
    }

    fun addAuthor(author: Author) {
        viewModelScope.launch {
            if (repository.createAuthor(author)) loadAuthors()
        }
    }

    fun updateAuthor(id: Int, author: Author) {
        viewModelScope.launch {
            if (repository.updateAuthor(id, author)) loadAuthors()
        }
    }

    fun deleteAuthor(id: Int) {
        viewModelScope.launch {
            if (repository.deleteAuthor(id)) loadAuthors()
        }
    }
}
