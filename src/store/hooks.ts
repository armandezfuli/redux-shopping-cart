import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux"
import { type AppDispatch, type RootState } from "./store"

type DispatchFunction = () => AppDispatch

export const useCartDispacth: DispatchFunction = useDispatch

export const useCartSelector: TypedUseSelectorHook<RootState> = useSelector

