import { RouterProvider } from "react-router"
import { AppRouter } from "./modules/core/routes/AppRouter"

const App = () => {
  return <RouterProvider router={AppRouter} />
}

export default App
