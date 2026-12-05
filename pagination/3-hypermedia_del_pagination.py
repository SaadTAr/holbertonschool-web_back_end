#!/usr/bin/env python3
"""Deletion-resilient hypermedia pagination module."""
import csv
from typing import List, Dict


class Server:
    """Server supporting deletion-resilient pagination."""

    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self):
        """Initialize the server."""
        self.__dataset = None
        self.__indexed_dataset = None

    def dataset(self) -> List[List]:
        """Return the cached dataset."""
        if self.__dataset is None:
            with open(self.DATA_FILE) as f:
                reader = csv.reader(f)
                self.__dataset = list(reader)[1:]
        return self.__dataset

    def indexed_dataset(self) -> Dict[int, List]:
        """Return the indexed dataset."""
        if self.__indexed_dataset is None:
            self.__indexed_dataset = {
                i: row for i, row in enumerate(self.dataset())
            }
        return self.__indexed_dataset

    def get_hyper_index(self, index: int = None,
                        page_size: int = 10) -> Dict:
        """Return a page while skipping deleted records."""
        dataset = self.indexed_dataset()
        assert type(index) is int
        assert 0 <= index < len(self.dataset())

        data = []
        current = index
        total = len(self.dataset())

        while len(data) < page_size and current < total:
            if current in dataset:
                data.append(dataset[current])
            current += 1

        return {
            "index": index,
            "next_index": current,
            "page_size": page_size,
            "data": data
        }
