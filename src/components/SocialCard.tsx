import React from 'react';
import styled from 'styled-components';
import { Send, Instagram, Music } from 'lucide-react';

const SocialCard = () => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="boxshadow" />
        <div className="main">
          <div className="top" />
          <div className="left side" />
          <div className="right side" />
          <div className="title">COMMUNITY</div>
          <div className="button-container">
            <a href="https://t.me/JasonNewsTrade" target="_blank" rel="noopener noreferrer" className="button" title="Telegram">
              <Send className="svg" />
            </a>
            <a href="https://instagram.com/nox.nova.code" target="_blank" rel="noopener noreferrer" className="button" title="Instagram">
              <Instagram className="svg" />
            </a>
            <a href="https://tiktok.com/@max.trading.cms" target="_blank" rel="noopener noreferrer" className="button" title="TikTok">
              <Music className="svg" />
            </a>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    position: relative;
    height: 300px;
    width: 230px;
    margin: 0 auto;
  }

  .card .boxshadow {
    position: absolute;
    height: 100%;
    width: 100%;
    border: 1px solid var(--primary);
    transform: scale(0.8);
    box-shadow: var(--primary) 0px 30px 70px 0px;
    transition: all 0.5s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    opacity: 0.3;
  }

  .card:hover .boxshadow {
    opacity: 0.6;
    transform: scale(0.9);
  }

  .card .main {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: var(--primary);
    background: linear-gradient(0deg, var(--bg-base) 0%, var(--primary) 60%, var(--bg-base) 100%);
    position: relative;
    clip-path: polygon(0 0, 100% 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 40px) 100%, 40px 100%, 0 calc(100% - 40px));
    box-shadow: var(--primary) 0px 7px 29px 0px;
    transition: all 0.3s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    border: 1px solid var(--border-strong);
  }

  .card .main .top {
    position: absolute;
    top: 0px;
    left: 0;
    width: 0px;
    height: 0px;
    z-index: 2;
    border-top: 115px solid var(--bg-base);
    border-left: 115px solid transparent;
    border-right: 115px solid transparent;
    transition: all 0.5s cubic-bezier(0.785, 0.135, 0.15, 0.86);
  }

  .card .main .side {
    position: absolute;
    width: 100%;
    top: 0;
    transform: translateX(-50%);
    height: 101%;
    background: var(--bg-base);
    clip-path: polygon(0% 0%, 50% 0, 95% 45%, 100% 100%, 0% 100%);
    transition: all 0.5s cubic-bezier(0.785, 0.135, 0.15, 0.86) 1s;
  }

  .card .main .left {
    left: 0;
  }

  .card .main .right {
    right: 0;
    transform: translateX(50%) scale(-1, 1);
  }

  .card .main .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 90px;
    font-weight: bold;
    font-size: 18px;
    letter-spacing: 0.2em;
    opacity: 0;
    z-index: 5;
    color: var(--text-main);
    transition: all 0.2s ease-out 0s;
  }

  .card .main .button-container {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
  }

  .card .main .button-container .button {
    position: absolute;
    transform: translateX(-50%);
    padding: 8px 12px;
    clip-path: polygon(0 0, 100% 0, 81% 100%, 21% 100%);
    background: var(--bg-base);
    border: 1px solid var(--border-subtle);
    color: var(--primary);
    display: grid;
    place-content: center;
    cursor: pointer;
    transition: all 0.5s cubic-bezier(0.785, 0.135, 0.15, 0.86);
  }

  .card .main .button-container .button .svg {
    width: 16px;
    height: 16px;
    transition: all 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
  }

  .card .main .button-container .button:nth-child(1) {
    bottom: 300px;
    transition-delay: 0.4s;
  }

  .card .main .button-container .button:nth-child(2) {
    bottom: 300px;
    transition-delay: 0.6s;
  }

  .card .main .button-container .button:nth-child(3) {
    bottom: 300px;
    transition-delay: 0.8s;
  }

  .card .main .button-container .button:hover {
    background: var(--primary);
    color: white;
  }

  .card .main .button-container .button:hover .svg {
    transform: scale(1.2);
  }

  .card .main .button-container .button:active .svg {
    transform: scale(0.7);
  }

  .card:hover .main {
    transform: scale(1.05);
  }

  .card:hover .main .top {
    top: -50px;
  }

  .card:hover .main .left {
    left: -50px;
    transition: all 0.5s cubic-bezier(0.785, 0.135, 0.15, 0.86) 0.1s;
  }

  .card:hover .main .right {
    right: -50px;
    transition: all 0.5s cubic-bezier(0.785, 0.135, 0.15, 0.86) 0.1s;
  }

  .card:hover .main .title {
    opacity: 1;
    transition: all 0.2s ease-out 1.3s;
  }

  .card:hover .main .button-container .button:nth-child(1) {
    bottom: 80px;
    transition-delay: 0.8s;
  }

  .card:hover .main .button-container .button:nth-child(2) {
    bottom: 40px;
    transition-delay: 0.6s;
  }

  .card:hover .main .button-container .button:nth-child(3) {
    bottom: 0;
    transition-delay: 0.4s;
  }
`;

export default SocialCard;
