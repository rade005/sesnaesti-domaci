import { atom } from "recoil";
import {userStateEffect} from "../Effects/UserStateEffect";

export const tasksState = atom({
    key: "tasksState",
    default: [
        userStateEffect()
    ],
});