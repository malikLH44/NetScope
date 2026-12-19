import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { navigationItems } from './app/navigation'
import AppLayout from './layouts/AppLayout'
import OverviewPage from './pages/OverviewPage'
import PlaceholderPage from './pages/PlaceholderPage'
import './App.css'

const moduleItems = navigationItems.filter((item) => item.path !== '/')

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          {moduleItems.map((item) => (
            <Route
              key={item.path}
              path={item.path.slice(1)}
              element={
                <PlaceholderPage
                  title={item.label}
                  description={item.description}
                />
              }
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App