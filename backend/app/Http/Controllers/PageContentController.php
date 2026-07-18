<?php

namespace App\Http\Controllers;

use App\Models\PageContent;
use Illuminate\Http\Request;

class PageContentController extends Controller
{
    public function index()
    {
        return response()->json(PageContent::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'section_key' => 'required|string|unique:page_contents',
            'title' => 'nullable|string|max:255',
            'body' => 'nullable|string',
        ]);

        $content = PageContent::create($validated);
        return response()->json($content, 201);
    }

    public function show(PageContent $pageContent)
    {
        return response()->json($pageContent);
    }

    public function update(Request $request, PageContent $pageContent)
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'body' => 'nullable|string',
        ]);

        $pageContent->update($validated);
        return response()->json($pageContent);
    }

    public function destroy(PageContent $pageContent)
    {
        $pageContent->delete();
        return response()->json(null, 204);
    }
}
