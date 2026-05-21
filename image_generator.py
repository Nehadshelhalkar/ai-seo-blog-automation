from openai import OpenAI
from dotenv import load_dotenv
import os
import base64
from pathlib import Path

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)


def generate_image(topic):

    try:

        response = client.images.generate(

            model="gpt-image-1",

            prompt=f"""
            Professional featured image for blog about {topic}.

            Modern blog banner.
            High quality.
            Futuristic style.
            """,

            size="1536x1024"
        )

        image_base64 = response.data[0].b64_json

        image_bytes = base64.b64decode(image_base64)

        image_folder = "generated_images"

        os.makedirs(image_folder, exist_ok=True)

        filename = f"{topic.replace(' ', '_')}.png"

        image_path = os.path.join(image_folder, filename)

        with open(image_path, "wb") as f:
            f.write(image_bytes)

        return f"http://127.0.0.1:8000/{image_path}"

    except Exception as e:

        print("IMAGE ERROR:", e)

        return None