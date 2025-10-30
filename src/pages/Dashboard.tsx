import { useState } from 'react'
import '../App.css'
import { Button } from '../components/Buttons'
import { Card } from '../components/Card'
import { CreateContentModal } from '../components/CreateContentModal'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'

export function Dashboard() {

  const [modalOpen, setModalOpen] = useState(false)

  return <div>
    <Sidebar />
    <div className='p-4 ml-72 min-h-screen bg-gray-100' border-2>
      <CreateContentModal open={modalOpen} onClose={() => {
        setModalOpen(false)
      }} />
      <div className='flex justify-end gap-4'>
        <Button variant="primary" size='md' startIcon={<ShareIcon size={'md'} />} text="Share" onClick={() => { }} />
        <Button onClick={() => { setModalOpen(true) }} variant="secondary" size='lg' startIcon={<PlusIcon size={'md'} />} text="Add content" />
      </div>
      <div className='flex gap-4'>
        <Card type='twitter' link="https://x.com/kirat_tw/status/1633685473821425666" title='First tweet' />

        <Card type='youtube' link="https://www.youtube.com/watch?v=5xf4_Kx7azg" title='First Video' />
      </div>


    </div>
  </div>

}

