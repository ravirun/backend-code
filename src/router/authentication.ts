import express from 'express'
import { register } from '../controllers/authencation'

export default (router: express.Router) => {
    router.post("/auth/register", register)
}