import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from sqlalchemy.orm import Session

from app.database import Base
from app.database import engine
from app.database import SessionLocal

from app.models import Blog

from app.schemas import BlogRequest

from app.ai_generator import generate_blog_content
from app.image_generator import generate_image
from fastapi.staticfiles import StaticFiles


Base.metadata.create_all(bind=engine)

app = FastAPI()


os.makedirs("generated_images", exist_ok=True)


app.mount(
    "/generated_images",
    StaticFiles(directory="generated_images"),
    name="generated_images"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():

    return {
        "message": "AI SEO Blog Automation Agent Running"
    }


@app.post("/generate-blog")
def generate_blog(data: BlogRequest):

    try:

        db: Session = SessionLocal()

        ai_response = generate_blog_content(data)

        image_url = generate_image(data.topic)

        new_blog = Blog(

            topic=data.topic,

            keywords=data.keywords,

            audience=data.audience,

            tone=data.tone,

            title=data.topic,

            content=ai_response,

            meta_title=f"{data.topic} SEO Guide",

            meta_description=f"Best guide about {data.topic}",

            tags=data.keywords,

            slug=data.topic.lower().replace(" ", "-"),

            image_url=image_url,

            research="AI Generated Research"
        )

        db.add(new_blog)

        db.commit()

        db.refresh(new_blog)

        return {

            "success": True,

            "blog": {

                "title": new_blog.title,

                "content": new_blog.content,

                "image_url": new_blog.image_url,

                "meta_title": new_blog.meta_title,

                "meta_description": new_blog.meta_description,

                "tags": new_blog.tags,

                "slug": new_blog.slug
            }
        }

    except Exception as e:

        return {
            "error": str(e)
        }