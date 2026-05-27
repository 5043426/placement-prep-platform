import { readJSON, writeJSON, generateId } from '../utils/fileStorage.js';

// Save note
export const saveNote = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const data = await readJSON('notes.json') || { notes: [] };

    const newNote = {
      id: generateId(),
      userId: req.userId,
      title,
      content,
      tags: tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    data.notes.push(newNote);
    await writeJSON('notes.json', data);

    res.status(201).json({
      message: 'Note saved successfully',
      note: newNote,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save note', error: error.message });
  }
};

// Get user notes
export const getUserNotes = async (req, res) => {
  try {
    const data = await readJSON('notes.json') || { notes: [] };
    const userNotes = data.notes.filter(n => n.userId === req.userId);

    res.json({ notes: userNotes });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notes', error: error.message });
  }
};

// Update note
export const updateNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const { title, content, tags } = req.body;

    const data = await readJSON('notes.json') || { notes: [] };
    const note = data.notes.find(n => n.id === noteId && n.userId === req.userId);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (title) note.title = title;
    if (content) note.content = content;
    if (tags) note.tags = tags;
    note.updatedAt = new Date().toISOString();

    await writeJSON('notes.json', data);

    res.json({
      message: 'Note updated successfully',
      note,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update note', error: error.message });
  }
};

// Delete note
export const deleteNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const data = await readJSON('notes.json') || { notes: [] };
    const noteIndex = data.notes.findIndex(n => n.id === noteId && n.userId === req.userId);

    if (noteIndex === -1) {
      return res.status(404).json({ message: 'Note not found' });
    }

    data.notes.splice(noteIndex, 1);
    await writeJSON('notes.json', data);

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete note', error: error.message });
  }
};

// Bookmark question/challenge
export const toggleBookmark = async (req, res) => {
  try {
    const { itemId, itemType } = req.body;

    if (!itemId || !itemType) {
      return res.status(400).json({ message: 'Item ID and type are required' });
    }

    const data = await readJSON('bookmarks.json') || { bookmarks: [] };

    const existingBookmark = data.bookmarks.find(
      b => b.userId === req.userId && b.itemId === itemId && b.itemType === itemType
    );

    if (existingBookmark) {
      data.bookmarks = data.bookmarks.filter(b => b !== existingBookmark);
      await writeJSON('bookmarks.json', data);
      return res.json({ message: 'Bookmark removed', bookmarked: false });
    }

    data.bookmarks.push({
      id: generateId(),
      userId: req.userId,
      itemId,
      itemType,
      createdAt: new Date().toISOString(),
    });

    await writeJSON('bookmarks.json', data);

    res.json({ message: 'Bookmark added', bookmarked: true });
  } catch (error) {
    res.status(500).json({ message: 'Failed to toggle bookmark', error: error.message });
  }
};

// Get user bookmarks
export const getUserBookmarks = async (req, res) => {
  try {
    const data = await readJSON('bookmarks.json') || { bookmarks: [] };
    const userBookmarks = data.bookmarks.filter(b => b.userId === req.userId);

    res.json({ bookmarks: userBookmarks });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch bookmarks', error: error.message });
  }
};
