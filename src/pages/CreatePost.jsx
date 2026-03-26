import { useState } from 'react';
import { UploadCloud, Link as LinkIcon, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostContext';
import './CreatePost.css';

export default function CreatePost() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [link, setLink] = useState('');
  const navigate = useNavigate();
  const { createPost } = usePosts();

  const handlePost = async () => {
    if (!caption || !link) {
      alert("Please provide both a caption and an Amazon link!");
      return;
    }
    await createPost(caption, file, link);
    navigate('/');
  };

  return (
    <div className="page-container">
      <h2 className="page-title text-gradient">Share a Flex</h2>
      
      <div 
        className={`upload-zone ${dragActive ? 'active' : ''}`}
        onDragEnter={() => setDragActive(true)}
        onDragLeave={() => setDragActive(false)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
           e.preventDefault();
           setDragActive(false);
           if (e.dataTransfer.files && e.dataTransfer.files[0]) {
               setFile(e.dataTransfer.files[0]);
           }
        }}
        onClick={() => document.getElementById('fileUpload').click()}
      >
        <input 
          id="fileUpload" 
          type="file" 
          style={{display: 'none'}} 
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) setFile(e.target.files[0]);
          }}
          accept="image/*"
        />
        <UploadCloud size={48} color="#f9ce34" opacity={0.8} />
        <p>{file ? file.name : "Tap or drag to upload a photo"}</p>
      </div>

      <div className="form-group">
        <label>Caption</label>
        <textarea 
          placeholder="Tell us about your accessory..." 
          value={caption} 
          onChange={(e) => setCaption(e.target.value)} 
        />
      </div>

      <div className="form-group">
        <label>Amazon Affiliate Link <DollarSign size={14} className="inline-icon" /></label>
        <div className="input-with-icon">
          <LinkIcon size={18} className="input-icon" />
          <input 
            type="text" 
            placeholder="https://amazon.com/..." 
            value={link} 
            onChange={(e) => setLink(e.target.value)} 
          />
        </div>
        <p className="input-hint">Earn tokens when people buy using your link!</p>
      </div>

      <button className="submit-btn text-gradient-bg" onClick={handlePost}>Post Flex</button>
    </div>
  );
}
