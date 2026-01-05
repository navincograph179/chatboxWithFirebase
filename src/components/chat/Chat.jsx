import React, { useEffect, useRef, useState } from 'react'
import EmojiPicker from 'emoji-picker-react';
import './chat.css'

const Chat = () => {

  const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
  const [text, setText] = useState("");
  const [chat, setChat] = useState();

  const endRef = useRef(null)

  useEffect(()=> {
    endRef.current?.scrollIntoView({behavior: "smooth"});
  },[])

  useEffect(() =>{},{});

  const handleEmoji = (e) => {
    setText(prev => prev + e.emoji);
    setOpenEmojiPicker(false);
  }

  return (
    <div className='chat'>
      {/* chat top component */}
      <div className="top">
        {/* user info */}
        <div className="user">
          <img src="./avatar.png" alt="" />
          <div className="texts">
            <span>John Doe</span>
            <p>online</p>
          </div>
        </div>

        {/* icons */}
        <div className="icons">
          <img src="./phone.png" alt="" />
          <img src="./video.png" alt="" />
          <img src="./more.png" alt="" />
        </div>
      </div>

      {/* ==================================== */}


      {/* chat center component */}
      <div className="center custom-scroll">
        {/* Messages List */}
        <div className="message">
          <img src="./avatar.png" alt="" />
          <div className="texts">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam illum ducimus accusamus molestias voluptatibus cupiditate! Provident accusantium ex eum laudantium?</p>
            <span>1 min ago</span>
          </div>
        </div>


         <div className="message own">
          <div className="texts">
            <img src="https://images.unsplash.com/photo-1693045181224-9fc2f954f054?q=80&w=1179&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam illum ducimus accusamus molestias voluptatibus cupiditate! Provident accusantium ex eum laudantium?</p>
            <span>1 min ago</span>
          </div>
        </div>


         <div className="message">
          <img src="./avatar.png" alt="" />
          <div className="texts">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam illum ducimus accusamus molestias voluptatibus cupiditate! Provident accusantium ex eum laudantium?</p>
            <span>1 min ago</span>
          </div>
        </div>


         <div className="message own">
          <div className="texts">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam illum ducimus accusamus molestias voluptatibus cupiditate! Provident accusantium ex eum laudantium?</p>
            <span>1 min ago</span>
          </div>
        </div>
        {/* endRef is used to scroll to last messages list while refreshing */}
        <div ref={endRef}></div>
      </div>
      {/* ==================================== */}

      {/* chat bottom component */}
      <div className="bottom">

        {/* icons group */}
        <div className="icons">
          <img src="./img.png" alt="" />
          <img src="./camera.png" alt="" />
          <img src="./mic.png" alt="" />
        </div>

        {/* input field: type a message */}
        <input
          type="text"
          placeholder='Type a message'
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* emoji icon */}
        <div className="emoji">
          <img src="./emoji.png" alt="" onClick={() => setOpenEmojiPicker(prev => !prev)} />
          <div className="picker">
            <EmojiPicker open={openEmojiPicker} onEmojiClick={handleEmoji} />
          </div>
        </div>

        {/* send button */}
        <button className='sendButton'>送信</button>
      </div>
      {/* ==================================== */}
    </div>
  )
}

export default Chat