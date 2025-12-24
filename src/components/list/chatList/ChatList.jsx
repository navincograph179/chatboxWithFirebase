import React, { useState } from 'react'
import './chatList.css'
import Modal from '../../modal/Modal'

const ChatList = () => {

  const [addMode, setAddMode] = useState(false)
  {/* Modal for creating new chat */ }
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className='chatList'>

      {/* Search input and Add Button */}
      <div className="search">
        <div className="searchBar">
          <img src="./search.png" alt="" />
          <input type="text" placeholder='Search' />
        </div>

        <img src={addMode ? "./minus.png" : "./plus.png"} alt=""
          onClick={() => setAddMode(prev => !prev)}
          className='add' />
        <Modal
          isOpen={addMode}
          onClose={() => setAddMode(false)}
        />
      </div>


      {/* Chat Items lists */}

      <div className="item">
        <img src="./avatar.png" alt="user icon" />
        <div className='texts'>
          <span>田中 恵奈</span>
          <p>お疲れ様です。</p>
        </div>
      </div>


      <div className="item">
        <img src="./avatar.png" alt="user icon" />
        <div className='texts'>
          <span>田中 恵奈</span>
          <p>お疲れ様です。</p>
        </div>
      </div>

      <div className="item">
        <img src="./avatar.png" alt="user icon" />
        <div className='texts'>
          <span>田中 恵奈</span>
          <p>お疲れ様です。</p>
        </div>
      </div>



      <div className="item">
        <img src="./avatar.png" alt="user icon" />
        <div className='texts'>
          <span>田中 恵奈</span>
          <p>お疲れ様です。</p>
        </div>
      </div>



    </div>
  )
}

export default ChatList