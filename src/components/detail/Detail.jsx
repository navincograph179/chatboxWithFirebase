import React from 'react'
import './detail.css'
import { signOut } from "firebase/auth";
import { auth } from '../lib/firebase';
import { useUserStore } from '../lib/userStore';

const Detail = () => {
  const {currentUser} = useUserStore();
  return (
    <div className='detail'>

      {/* User details */}
      <div className="user">
        <img src={currentUser?.avatar || "./avatar.png"} alt="" />
        <h2>{currentUser.username}</h2>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>

      {/* Info Section */}
      <div className="info">
        {/* Chat Settings */}
        <div className="option">
          <div className="title">
            <span>Chat Settings</span>
            <img src="./arrowDown.png" alt="" />
          </div>
        </div>

        {/* Privacy & help */}
        <div className="option">
          <div className="title">
            <span>Privacy & help</span>
            <img src="./arrowDown.png" alt="" />
          </div>
        </div>

        {/* Shared Photos */}
        <div className="option">
          <div className="title">
            <span>Shared Photos</span>
            <img src="./arrowDown.png" alt="" />
          </div>

          <div className="photos">
            {/* Photo Items */}
            <div className="photoItem">
              <div className="photoDetail">
                <img src="https://images.unsplash.com/photo-1619070849223-c02f450670ed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <span>photo_sunset.png</span>
              </div>
              <img src="./download.png" alt="" className='download-icon' />
            </div>

            {/* Photo Items */}
            <div className="photoItem">
              <div className="photoDetail">
                <img src="https://images.unsplash.com/photo-1766326789373-6f30e149f1ef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <span>photo_sunset.png</span>
              </div>
              <img src="./download.png" alt="" className='download-icon' />
            </div>

            {/* Photo Items */}
            <div className="photoItem">
              <div className="photoDetail">
                <img src="https://images.unsplash.com/photo-1761839257046-84e95464cc52?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <span>photo_sunset.png</span>
              </div>
              <img src="./download.png" alt="" className='download-icon' />
            </div>

            {/* Photo Items */}
            <div className="photoItem">
              <div className="photoDetail">
                <img src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <span>photo_sunset.png</span>
              </div>
              <img src="./download.png" alt="" className='download-icon' />
            </div>

          </div>
        </div>

        {/* Shared Files */}
        <div className="option">
          <div className="title">
            <span>Shared Files</span>
            <img src="./arrowDown.png" alt="" />
          </div>
        </div>

        {/* Block User Button */}
        <div className="btn-group">
          <button>Block User</button>
          <button className='logout-btn' onClick={() => signOut(auth)} >Logout</button>
        </div>
      </div>

    </div>
  )
}

export default Detail