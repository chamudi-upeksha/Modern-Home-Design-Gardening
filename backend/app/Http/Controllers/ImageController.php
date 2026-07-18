<?php

namespace App\Http\Controllers;

use App\Models\Image;
use Illuminate\Http\Request;

class ImageController extends Controller
{
    public function index()
    {
        return response()->json(Image::with('category')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'is_featured' => 'boolean',
            'image' => 'required|image|max:20480',
        ]);

        $image = Image::create([
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'category_id' => $validated['category_id'],
            'is_featured' => $validated['is_featured'] ?? false,
        ]);

        if ($request->hasFile('image')) {
            $media = $image->addMediaFromRequest('image')->toMediaCollection('images');
            $image->update([
                'image_url' => $media->getUrl(),
                'thumbnail_url' => $media->getUrl(),
            ]);
        }

        return response()->json($image->load('category'), 201);
    }

    public function show(Image $image)
    {
        return response()->json($image->load('category'));
    }

    public function update(Request $request, Image $image)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'sometimes|required|exists:categories,id',
            'is_featured' => 'boolean',
        ]);

        $image->update($validated);
        return response()->json($image->load('category'));
    }

    public function destroy(Image $image)
    {
        $image->delete();
        return response()->json(null, 204);
    }
}
