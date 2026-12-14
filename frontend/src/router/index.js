// import the views
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import Experience from "../views/Experience.vue";
import Projects from '../views/Projects.vue'
import {createRouter, createWebHistory} from "vue-router";

// define routes
const routes = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/contact', component: Contact },
    { path: '/experience', component: Experience },
    { path: '/projects', component: Projects }
]

// create router
const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router