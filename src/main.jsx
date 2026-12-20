import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import { initialRequests, initialConversations } from './data/mockData'
import Home from './pages/Home'
import KidsPage from './pages/Kids'
import Requests from './pages/Requests'
import RequestDetail from './pages/RequestDetail'
import Messages from './pages/Messages'
import Progress from './pages/Progress'
import Notes from './pages/Notes'
import Recs from './pages/Recs'
import Profile from './pages/Profile'
import SectionDetail from './pages/SectionDetail'
import { Toaster } from 'sonner'
import './index.css'

function Root() {
  const [requests, setRequests] = useState(initialRequests)
  const [conversations, setConversations] = useState(initialConversations)

  const unreadMessages = conversations.reduce((sum, c) => sum + c.unread, 0)

  const handleRequestAction = (id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  const handleMarkRead = (convId) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, unread: 0 } : c)),
    )
  }

  const handleSendMessage = (convId, msg) => {
    const time = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              unread: 0,
              lastTime: 'الآن',
              messages: [...c.messages, { id: Date.now(), time, ...msg }],
            }
          : c,
      ),
    )
  }

  return (
    <Routes>
      <Route element={<Layout requestsCount={requests.length} unreadMessages={unreadMessages} />}>
        <Route index element={<Home requests={requests} unreadMessages={unreadMessages} />} />
        <Route
          path="requests"
          element={<Requests requests={requests} onAction={handleRequestAction} />}
        />
        <Route
          path="requests/:id"
          element={<RequestDetail requests={requests} onAction={handleRequestAction} />}
        />
        <Route path="children" element={<KidsPage />} />
        <Route path="children/:id" element={<Progress />} />
        <Route path="children/:id/notes" element={<Notes />} />
        <Route path="children/:id/recs" element={<Recs />} />
        <Route path="children/:id/section/:sectionName" element={<SectionDetail />} />
        <Route
          path="messages"
          element={
            <Messages
              conversations={conversations}
              onSendMessage={handleSendMessage}
              onMarkRead={handleMarkRead}
            />
          }
        />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Toaster position="top-center" richColors dir="rtl" />
      <Root />
    </BrowserRouter>
  </StrictMode>,
)