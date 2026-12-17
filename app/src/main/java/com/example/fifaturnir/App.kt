package com.example.fifaturnir

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController

enum class Mode(val title: String) {
    MULTI_TEAM("Jedan igrač, više timova"),
    SINGLE_TEAM("Jedan igrač, jedan tim")
}

@Composable
fun App() {
    val navController = rememberNavController()
    var name by rememberSaveable { mutableStateOf("") }
    var mode by rememberSaveable { mutableStateOf(Mode.MULTI_TEAM) }

    NavHost(
        navController = navController,
        startDestination = "home"
    ) {
        composable("home") {
            HomeScreen(
                onNew = {
                    navController.navigate("new") {
                        launchSingleTop = true
                    }
                }
            )
        }

        composable("new") {
            NewTournamentScreen(
                name = name,
                mode = mode,
                onNameChange = { name = it },
                onModeChange = { mode = it },
                onBack = { navController.popBackStack() },
                onNext = { navController.navigate("tournament") }
            )
        }

        composable("tournament") {
            TournamentScreen(
                name = name,
                mode = mode,
                onBack = { navController.popBackStack() }
            )
        }
    }
}
