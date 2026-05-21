from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)


def generate_blog_content(data):

    prompt = f"""
You are an expert SEO blog writer.

Write a detailed SEO optimized blog.

TOPIC:
{data.topic}

KEYWORDS:
{data.keywords}

TARGET AUDIENCE:
{data.audience}

TONE:
{data.tone}

Generate:
1. SEO Title
2. Meta Description
3. SEO Tags
4. Slug
5. Research Summary
6. Full SEO Blog
"""

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.7
    )

    return response.choices[0].message.content