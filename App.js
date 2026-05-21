import React, { useState } from "react"
import axios from "axios"
import ReactMarkdown from "react-markdown"

function App() {
  const [topic, setTopic] = useState("")
  const [keywords, setKeywords] = useState("")
  const [audience, setAudience] = useState("")
  const [tone, setTone] = useState("")

  const [loading, setLoading] = useState(false)
  const [blog, setBlog] = useState(null)

  const generateBlog = async () => {
    try {
      setLoading(true)

      const response = await axios.post(
        "http://127.0.0.1:8000/generate-blog",
        {
          topic,
          keywords,
          audience,
          tone,
        }
      )

      setBlog(response.data.blog)

      setLoading(false)

    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "40px 20px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            marginBottom: "30px",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "#2563eb",
              fontSize: "40px",
              marginBottom: "30px",
            }}
          >
            AI SEO Blog Generator
          </h1>

          {/* FORM */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            <input
              type="text"
              placeholder="Enter Blog Topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="SEO Keywords"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Target Audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Writing Tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              style={inputStyle}
            />
          </div>

          <button
            onClick={generateBlog}
            style={buttonStyle}
          >
            {loading ? "Generating Blog..." : "Generate Blog"}
          </button>
        </div>

        {/* BLOG */}

        {blog && (
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            {/* IMAGE */}

            {blog.image_url && (
              <img
                src={blog.image_url}
                alt="blog"
                style={{
                  width: "100%",
                  maxHeight: "600px",
                  background: "#e2e8f0",
                  padding: "20px",
                  borderBottom: "1px solid #ddd",
                }}
              />
            )}

            {/* BLOG CONTENT */}

            <div
              style={{
                padding: "50px",
              }}
            >
              <h1
                style={{
                  fontSize: "42px",
                  marginBottom: "30px",
                  lineHeight: "1.3",
                  color: "#0f172a",
                }}
              >
                {blog.title}
              </h1>

              {/* BLOG TEXT */}

              <div className="markdown-content">
                <ReactMarkdown>
                  {blog.content}
                </ReactMarkdown>
              </div>

              {/* SEO SECTION */}

              <div
                style={{
                  marginTop: "60px",
                  borderTop: "1px solid #ddd",
                  paddingTop: "30px",
                }}
              >
                <h2
                  style={{
                    marginBottom: "20px",
                    color: "#2563eb",
                  }}
                >
                  SEO Information
                </h2>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                  }}
                >
                  <div style={seoBox}>
                    <h3>Meta Title</h3>
                    <p>{blog.meta_title}</p>
                  </div>

                  <div style={seoBox}>
                    <h3>Meta Description</h3>
                    <p>{blog.meta_description}</p>
                  </div>

                  <div style={seoBox}>
                    <h3>Tags</h3>
                    <p>{blog.tags}</p>
                  </div>

                  <div style={seoBox}>
                    <h3>Slug</h3>
                    <p>{blog.slug}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MARKDOWN STYLING */}

      <style>
        {`
          .markdown-content h1 {
            font-size: 38px;
            margin-top: 40px;
            margin-bottom: 20px;
            color: #0f172a;
          }

          .markdown-content h2 {
            font-size: 32px;
            margin-top: 35px;
            margin-bottom: 20px;
            color: #1e293b;
          }

          .markdown-content h3 {
            font-size: 26px;
            margin-top: 30px;
            margin-bottom: 15px;
            color: #334155;
          }

          .markdown-content p {
            font-size: 18px;
            line-height: 2;
            color: #334155;
            margin-bottom: 25px;
          }

          .markdown-content li {
            font-size: 18px;
            margin-bottom: 12px;
            line-height: 1.8;
          }

          .markdown-content strong {
            color: #0f172a;
          }

          .markdown-content ul,
          .markdown-content ol {
            padding-left: 30px;
            margin-bottom: 30px;
          }

          .markdown-content blockquote {
            border-left: 5px solid #2563eb;
            padding-left: 20px;
            color: #475569;
            margin: 30px 0;
          }
        `}
      </style>
    </div>
  )
}

const inputStyle = {
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  fontSize: "16px",
  outline: "none",
}

const buttonStyle = {
  width: "100%",
  marginTop: "25px",
  padding: "16px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "18px",
  cursor: "pointer",
  fontWeight: "bold",
}

const seoBox = {
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
}

export default App