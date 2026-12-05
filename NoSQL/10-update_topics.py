#!/usr/bin/env python3
"""Module for updating school topics."""


def update_topics(mongo_collection, name, topics):
    """Update topics for matching schools."""
    mongo_collection.update_many(
        {"name": name},
        {"$set": {"topics": topics}}
    )
