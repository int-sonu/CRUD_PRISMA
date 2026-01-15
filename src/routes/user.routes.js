import express from "express";
import { CreateUser, readalluser, readoneuser, updateuser, deleteduser,} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/add", CreateUser);
router.get("/read", readalluser);
router.get("/:id", readoneuser);
router.put("/:id", updateuser);
router.delete("/:id", deleteduser);

export default router;
