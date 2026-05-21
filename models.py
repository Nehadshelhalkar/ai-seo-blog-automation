from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text

from app.database import Base


class Blog(Base):

    __tablename__ = "blogs"

    id = Column(Integer, primary_key=True, index=True)

    topic = Column(String(255))

    keywords = Column(Text)

    audience = Column(String(255))

    tone = Column(String(255))

    title = Column(String(255))

    content = Column(Text)

    meta_title = Column(String(255))

    meta_description = Column(Text)

    tags = Column(Text)

    slug = Column(String(255))

    image_url = Column(String(500))

    research = Column(Text)