<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;  
use Illuminate\Support\Facades\DB;

class PropertyController extends Controller
{
    /**
     * Display a listing of properties.
     */
    // public function index(Request $request)
    // {
    //     $perPage = $request->get('per_page', 10);

    //     $query = Property::select(
    //             'properties.*',
    //             'states.name as state_name',
    //             'cities.city as city_name',
    //             'price_range.from_price',
    //             'price_range.to_price',
    //             'property_categories.name as property_category_name'
    //         )
    //         ->leftJoin('states', 'properties.state_id', '=', 'states.id')
    //         ->leftJoin('cities', 'properties.city_id', '=', 'cities.id')
    //         ->leftJoin('price_range', 'properties.price_range_id', '=', 'price_range.range_id')
    //         ->leftJoin('property_categories', 'properties.property_category', '=', 'property_categories.id')
    //         ->where('properties.is_deleted', 0);

    //     // Search
    //     if ($request->filled('search')) {

    //         $search = trim($request->search);

    //         $query->where(function ($q) use ($search) {

    //             $q->where('properties.property_name', 'LIKE', "%{$search}%")
    //                 ->orWhere('properties.builder_name', 'LIKE', "%{$search}%")
    //                 ->orWhere('properties.location', 'LIKE', "%{$search}%")
    //                 ->orWhere('properties.property_type', 'LIKE', "%{$search}%")
    //                 ->orWhere('properties.property_category', 'LIKE', "%{$search}%")
    //                 ->orWhere('cities.city', 'LIKE', "%{$search}%")
    //                 ->orWhere('states.name', 'LIKE', "%{$search}%");

    //         });
    //     }

    //     $properties = $query->orderByDesc('properties.property_id')->paginate($perPage);

    //     // $properties->getCollection()->transform(function ($property) {

    //     //     // JSON Fields
    //     //     foreach ([
    //     //         'localities',
    //     //         'facilities',
    //     //         'property_areas',
    //     //         'nearby_locations',
    //     //         'schema_markup',
    //     //         'property_image'
    //     //     ] as $field) {

    //     //         if (is_string($property->$field)) {

    //     //             $decoded = json_decode($property->$field, true);

    //     //             $property->$field = json_last_error() === JSON_ERROR_NONE
    //     //                 ? $decoded
    //     //                 : [];
    //     //         }

    //     //         if (is_null($property->$field)) {
    //     //             $property->$field = [];
    //     //         }
    //     //     }

    //     //     // Cover Image URL
    //     //     $property->property_cover_image_url = $property->property_cover_image
    //     //         ? asset('uploads/property/cover/' . $property->property_cover_image)
    //     //         : null;

    //     //     // Multiple Image URLs
    //     //     $property->property_image_urls = collect($property->property_image)->map(function ($image) {
    //     //         return asset('uploads/property/images/' . $image);
    //     //     })->values();

    //     //     // PDF URL
    //     //     $property->property_pdf_url = $property->property_pdf
    //     //         ? asset('uploads/property/pdf/' . $property->property_pdf)
    //     //         : null;

    //     //     return $property;
    //     // });

    //     $properties->getCollection()->transform(function ($property) {

    //         // Decode JSON fields
    //         foreach ([
    //             'localities',
    //             'facilities',
    //             'property_areas',
    //             'nearby_locations',
    //             'schema_markup',
    //             'property_image'
    //         ] as $field) {

    //             if (is_string($property->$field)) {
    //                 $decoded = json_decode($property->$field, true);

    //                 $property->$field = json_last_error() === JSON_ERROR_NONE
    //                     ? $decoded
    //                     : [];
    //             }

    //             if (is_null($property->$field)) {
    //                 $property->$field = [];
    //             }
    //         }

    //         // Get locality names
    //         $property->locality_names = [];

    //         if (!empty($property->localities)) {
    //             $property->locality_names = DB::table('localities')
    //                 ->whereIn('id', $property->localities)
    //                 ->pluck('name')
    //                 ->values();
    //         }

    //         // Cover Image URL
    //         $property->property_cover_image_url = $property->property_cover_image
    //             ? asset('uploads/property/cover/' . $property->property_cover_image)
    //             : null;

    //         // Multiple Image URLs
    //         $property->property_image_urls = collect($property->property_image)->map(function ($image) {
    //             return asset('uploads/property/images/' . $image);
    //         })->values();

    //         // PDF URL
    //         $property->property_pdf_url = $property->property_pdf
    //             ? asset('uploads/property/pdf/' . $property->property_pdf)
    //             : null;

    //         return $property;
    //     });

    //     return response()->json([
    //         'status' => true,
    //         'message' => 'Property list fetched successfully.',
    //         'data' => $properties->items(),
    //         'pagination' => [
    //             'current_page' => $properties->currentPage(),
    //             'last_page'    => $properties->lastPage(),
    //             'per_page'     => $properties->perPage(),
    //             'total'        => $properties->total(),
    //         ],
    //     ]);
    // }

    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);

        $query = Property::select(
                'properties.*',
                'states.name as state_name',
                'cities.city as city_name',
                'price_range.from_price',
                'price_range.to_price',
                'property_categories.name as property_category_name'
            )
            ->leftJoin('states', 'properties.state_id', '=', 'states.id')
            ->leftJoin('cities', 'properties.city_id', '=', 'cities.id')
            ->leftJoin('price_range', 'properties.price_range_id', '=', 'price_range.range_id')
            ->leftJoin('property_categories', 'properties.property_category', '=', 'property_categories.id')
            ->where('properties.is_deleted', 0);

        // Search
        if ($request->filled('search')) {

            $search = trim($request->search);

            $query->where(function ($q) use ($search) {
                $q->where('properties.property_name', 'LIKE', "%{$search}%")
                    ->orWhere('properties.builder_name', 'LIKE', "%{$search}%")
                    ->orWhere('properties.location', 'LIKE', "%{$search}%")
                    ->orWhere('properties.property_type', 'LIKE', "%{$search}%")
                    ->orWhere('property_categories.name', 'LIKE', "%{$search}%")
                    ->orWhere('cities.city', 'LIKE', "%{$search}%")
                    ->orWhere('states.name', 'LIKE', "%{$search}%");
            });
        }

        $properties = $query->orderByDesc('properties.property_id')->paginate($perPage);

        $properties->getCollection()->transform(function ($property) {

            // Decode JSON Fields
            foreach ([
                'localities',
                'facilities',
                'property_areas',
                'nearby_locations',
                'schema_markup',
                'property_image'
            ] as $field) {

                if (is_string($property->$field)) {
                    $decoded = json_decode($property->$field, true);

                    $property->$field = json_last_error() === JSON_ERROR_NONE
                        ? $decoded
                        : [];
                }

                if (is_null($property->$field)) {
                    $property->$field = [];
                }
            }

            /*
            |--------------------------------------------------------------------------
            | Locality Names
            |--------------------------------------------------------------------------
            */

            $property->locality_names = collect();

            if (!empty($property->localities)) {

                $property->locality_names = DB::table('localities')
                    ->whereIn('id', $property->localities)
                    ->pluck('name')
                    ->values();
            }

            /*
            |--------------------------------------------------------------------------
            | Property Category Labels
            |--------------------------------------------------------------------------
            */

            $property->category_labels = collect([
                'Premium'          => $property->is_premium,
                'New Launch'       => $property->is_new,
                'Ready to Move'    => $property->is_ready_to_move,
                'For Sale'         => $property->is_for_sale,
                'Rented'           => $property->is_rented,
                'Closed'           => $property->is_closed,
            ])->filter()->keys()->values();

            /*
            |--------------------------------------------------------------------------
            | Cover Image
            |--------------------------------------------------------------------------
            */

            $property->property_cover_image_url = $property->property_cover_image
                ? asset('uploads/property/cover/' . $property->property_cover_image)
                : null;

            /*
            |--------------------------------------------------------------------------
            | Property Images
            |--------------------------------------------------------------------------
            */

            $property->property_image_urls = collect($property->property_image)
                ->map(function ($image) {
                    return asset('uploads/property/images/' . $image);
                })
                ->values();

            /*
            |--------------------------------------------------------------------------
            | Brochure PDF
            |--------------------------------------------------------------------------
            */

            $property->property_pdf_url = $property->property_pdf
                ? asset('uploads/property/pdf/' . $property->property_pdf)
                : null;

            return $property;
        });

        return response()->json([
            'status' => true,
            'message' => 'Property list fetched successfully.',
            'data' => $properties->items(),
            'pagination' => [
                'current_page' => $properties->currentPage(),
                'last_page'    => $properties->lastPage(),
                'per_page'     => $properties->perPage(),
                'total'        => $properties->total(),
            ],
        ]);
    }



    private function createUploadDirectory($path)
    {
        if (!file_exists($path)) {
            mkdir($path, 0755, true);
        }
    }

    /**
     * Store a newly created property.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [

            // Basic Details
            'property_name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('properties', 'property_name')->where(function ($query) {
                    return $query->where('is_deleted', 0);
                }),
            ],

            'builder_name' => 'nullable|string|max:255',

            // File Uploads
            'property_cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:100',

            'property_image' => 'nullable|array',
            'property_image.*' => 'image|mimes:jpg,jpeg,png,webp|max:100',

            'property_pdf' => 'nullable|mimes:pdf|max:10240',

            // Basic Details
            'location' => 'nullable|string|max:255',
            'address' => 'nullable|string',

            'localities' => 'nullable|array',
            'facilities' => 'nullable|array',
            'property_areas' => 'nullable',

            'nearby_locations' => 'nullable|array',

            'property_type' => 'nullable|string|max:100',
            'property_category' => 'nullable|string|max:100',
            'property_description' => 'nullable|string',

            'city' => 'nullable|string|max:255',
            'contact_number' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',

            // Extra
            'land_type' => 'nullable|string|max:100',
            'rera' => 'nullable|string|max:255|unique:properties,rera',
            's_price' => 'nullable|numeric',

            'slug' => 'nullable|string|max:255|unique:properties,slug',

            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
            'short_description' => 'nullable|string',

            'beds' => 'nullable|integer',
            'baths' => 'nullable|integer',
            'balconies' => 'nullable|integer',
            'parking' => 'nullable|integer',

            'price_range_id' => 'nullable|integer',
            'creator_id' => 'nullable|integer',

            'area' => 'nullable|string|max:255',
            'builtup_area' => 'nullable|string|max:255',

            'state_id' => 'nullable|integer',
            'city_id' => 'nullable|integer',

            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',

            'property_status' => 'nullable|integer',
            'is_featured' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',

            'maps_url' => 'nullable|string',
            'schema_markup' => 'nullable|array',

            'commercial_adv' => 'nullable|string',

        ], [
            // Property Name
            'property_name.required' => 'Property name is required.',
            'property_name.unique'   => 'Property name already exists.',
            'property_name.max'      => 'Property name must not exceed 255 characters.',

            // Builder Name
            'builder_name.max' => 'Builder name must not exceed 255 characters.',

            // Cover Image
            'property_cover_image.image' => 'Property cover image must be an image.',
            'property_cover_image.mimes' => 'Property cover image must be a JPG, JPEG, PNG or WEBP file.',
            'property_cover_image.max'   => 'Property cover image must not be greater than 100 KB.',

            // Property Images
            'property_image.array'       => 'Property images must be an array.',
            'property_image.*.image'     => 'Each property image must be an image.',
            'property_image.*.mimes'     => 'Each property image must be a JPG, JPEG, PNG or WEBP file.',
            'property_image.*.max'       => 'Each property image must not be greater than 100 KB.',

            // PDF
            'property_pdf.file'  => 'Please upload a valid PDF file.',
            'property_pdf.mimes' => 'Property brochure must be a PDF file.',
            'property_pdf.max'   => 'Property brochure must not be greater than 10 MB.',

            // Email
            'email.email' => 'Please enter a valid email address.',

            // Contact
            'contact_number.max' => 'Contact number must not exceed 20 characters.',

            // Slug
            'slug.unique' => 'Slug already exists.',
            
            // RERA
            'rera.unique' => 'RERA already exists.',

            // Price
            's_price.numeric' => 'Starting price must be a numeric value.',

            // Coordinates
            'latitude.numeric'  => 'Latitude must be a valid number.',
            'longitude.numeric' => 'Longitude must be a valid number.',
        ]);

        if ($validator->fails()) {

            return response()->json([
                'status' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);

        }

        $data = $validator->validated();



        if ($request->hasFile('property_cover_image')) {

            $coverPath = public_path('uploads/property/cover');
            $this->createUploadDirectory($coverPath);

            $cover = $request->file('property_cover_image');

            $coverName = time() . '_' . $cover->getClientOriginalName();

            $cover->move($coverPath, $coverName);

            $data['property_cover_image'] = $coverName;
        }

        /*
        |--------------------------------------------------------------------------
        | Upload Multiple Images
        |--------------------------------------------------------------------------
        */


        if ($request->hasFile('property_image')) {

            $imagePath = public_path('uploads/property/images');
            $this->createUploadDirectory($imagePath);

            $images = [];

            foreach ($request->file('property_image') as $image) {

                $imageName = time() . '_' . uniqid() . '_' . $image->getClientOriginalName();

                $image->move($imagePath, $imageName);

                $images[] = $imageName;
            }

            $data['property_image'] = json_encode($images);
        }

        /*
        |--------------------------------------------------------------------------
        | Upload PDF
        |--------------------------------------------------------------------------
        */


        if ($request->hasFile('property_pdf')) {

            $pdfPath = public_path('uploads/property/pdf');
            $this->createUploadDirectory($pdfPath);

            $pdf = $request->file('property_pdf');

            $pdfName = time() . '_' . $pdf->getClientOriginalName();

            $pdf->move($pdfPath, $pdfName);

            $data['property_pdf'] = $pdfName;
        }

        /*
        |--------------------------------------------------------------------------
        | Convert Arrays to JSON
        |--------------------------------------------------------------------------
        */

        $data['localities'] = isset($data['localities'])
            ? json_encode($data['localities'])
            : null;

        $data['facilities'] = isset($data['facilities'])
            ? json_encode($data['facilities'])
            : null;

        $data['property_areas'] = isset($data['property_areas'])
            ? json_encode($data['property_areas'])
            : null;

        $data['nearby_locations'] = isset($data['nearby_locations'])
            ? json_encode($data['nearby_locations'])
            : null;

        $data['schema_markup'] = isset($data['schema_markup'])
            ? json_encode($data['schema_markup'])
            : null;

        $property = Property::create($data);

        return response()->json([

            'status' => true,
            'message' => 'Property created successfully.',

            'data' => $property,

        ], 201);
    }

    /**
     * Display the specified property.
     */
    public function show($id)
    {
        $property = Property::find($id);

        if (!$property) {
            return response()->json([
                'status' => false,
                'message' => 'Property not found.',
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $property,
        ]);
    }

    /**
     * Update the specified property.
     */


    public function update(Request $request, $id)
    {
        $property = Property::where('property_id', $id)->first();

        if (!$property) {
            return response()->json([
                'status' => false,
                'message' => 'Property not found.',
            ], 404);
        }

        $validator = Validator::make($request->all(), [

            // Basic Details
            'property_name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('properties', 'property_name')
                    ->ignore($property->property_id, 'property_id')
                    ->where(function ($query) {
                        return $query->where('is_deleted', 0);
                    }),
            ],

            'builder_name' => 'nullable|string|max:255',

            // Files
            'property_cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:100',

            'property_image' => 'nullable|array',
            'property_image.*' => 'image|mimes:jpg,jpeg,png,webp|max:100',

            'property_pdf' => 'nullable|mimes:pdf|max:10240',

            // Details
            'location' => 'nullable|string|max:255',
            'address' => 'nullable|string',

            'localities' => 'nullable|array',
            'facilities' => 'nullable|array',
            'property_areas' => 'nullable',
            'nearby_locations' => 'nullable|array',

            'property_type' => 'nullable|string|max:100',
            'property_category' => 'nullable|string|max:100',
            'property_description' => 'nullable|string',

            'city' => 'nullable|string|max:255',
            'contact_number' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',

            'land_type' => 'nullable|string|max:100',

            'rera' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('properties', 'rera')
                    ->ignore($property->property_id, 'property_id')
                    ->where(function ($query) {
                        return $query->where('is_deleted', 0);
                    }),
            ],

            's_price' => 'nullable|numeric',

            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('properties', 'slug')
                    ->ignore($property->property_id, 'property_id')
                    ->where(function ($query) {
                        return $query->where('is_deleted', 0);
                    }),
            ],

            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
            'short_description' => 'nullable|string',

            'beds' => 'nullable|integer',
            'baths' => 'nullable|integer',
            'balconies' => 'nullable|integer',
            'parking' => 'nullable|integer',

            'price_range_id' => 'nullable|integer',
            'creator_id' => 'nullable|integer',

            'area' => 'nullable|string|max:255',
            'builtup_area' => 'nullable|string|max:255',

            'state_id' => 'nullable|integer',
            'city_id' => 'nullable|integer',

            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',

            'property_status' => 'nullable|integer',
            'is_featured' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',

            'maps_url' => 'nullable|string',
            'schema_markup' => 'nullable|array',

            'commercial_adv' => 'nullable|string',

        ], [

            'property_name.unique' => 'Property name already exists.',
            'slug.unique' => 'Slug already exists.',
            'rera.unique' => 'RERA No. already exists.',

            'property_cover_image.image' => 'Property cover image must be an image.',
            'property_cover_image.mimes' => 'Property cover image must be JPG, JPEG, PNG or WEBP.',
            'property_cover_image.max' => 'Property cover image must not exceed 100 KB.',

            'property_image.*.image' => 'Each property image must be an image.',
            'property_image.*.mimes' => 'Each property image must be JPG, JPEG, PNG or WEBP.',
            'property_image.*.max' => 'Each property image must not exceed 100 KB.',

            'property_pdf.mimes' => 'Property brochure must be a PDF.',
            'property_pdf.max' => 'Property brochure must not exceed 10 MB.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        /*
        |--------------------------------------------------------------------------
        | Upload Cover Image
        |--------------------------------------------------------------------------
        */

            if ($request->hasFile('property_cover_image')) {

                $coverPath = public_path('uploads/property/cover');

                if (!file_exists($coverPath)) {
                    mkdir($coverPath, 0755, true);
                }

                if (
                    $property->property_cover_image &&
                    file_exists($coverPath . '/' . $property->property_cover_image)
                ) {
                    unlink($coverPath . '/' . $property->property_cover_image);
                }

                $cover = $request->file('property_cover_image');

                $coverName = time() . '_' . $cover->getClientOriginalName();

                $cover->move($coverPath, $coverName);

                $data['property_cover_image'] = $coverName;
            }

        /*
        |--------------------------------------------------------------------------
        | Upload Property Images
        |--------------------------------------------------------------------------
        */

        if ($request->hasFile('property_image') || $request->has('existing_images')) {

            $imagePath = public_path('uploads/property/images');

            if (!file_exists($imagePath)) {
                mkdir($imagePath, 0755, true);
            }

            // Existing images to keep
            $existingImages = $request->existing_images ?? [];

            // Upload new images
            if ($request->hasFile('property_image')) {

                foreach ($request->file('property_image') as $image) {

                    $imageName = time() . '_' . uniqid() . '_' . $image->getClientOriginalName();

                    $image->move($imagePath, $imageName);

                    $existingImages[] = $imageName;
                }
            }

            // Delete removed images
            $oldImages = json_decode($property->property_image, true) ?? [];

            foreach ($oldImages as $oldImage) {

                if (!in_array($oldImage, $existingImages)) {

                    if (file_exists($imagePath . '/' . $oldImage)) {
                        unlink($imagePath . '/' . $oldImage);
                    }
                }
            }

            $data['property_image'] = json_encode($existingImages);
        }

        /*
        |--------------------------------------------------------------------------
        | Upload PDF
        |--------------------------------------------------------------------------
        */

        // if ($request->hasFile('property_pdf')) {

        //     if ($property->property_pdf &&
        //         file_exists(public_path('uploads/property/pdf/'.$property->property_pdf))) {

        //         unlink(public_path('uploads/property/pdf/'.$property->property_pdf));
        //     }

        //     $pdf = $request->file('property_pdf');

        //     $pdfName = time().'_'.$pdf->getClientOriginalName();

        //     $pdf->move(public_path('uploads/property/pdf'), $pdfName);

        //     $data['property_pdf'] = $pdfName;
        // }



        if ($request->hasFile('property_pdf')) {

            $pdfPath = public_path('uploads/property/pdf');

            if (!file_exists($pdfPath)) {
                mkdir($pdfPath, 0755, true);
            }

            if (
                $property->property_pdf &&
                file_exists($pdfPath . '/' . $property->property_pdf)
            ) {
                unlink($pdfPath . '/' . $property->property_pdf);
            }

            $pdf = $request->file('property_pdf');

            $pdfName = time() . '_' . $pdf->getClientOriginalName();

            $pdf->move($pdfPath, $pdfName);

            $data['property_pdf'] = $pdfName;
        }

        /*
        |--------------------------------------------------------------------------
        | Convert Arrays
        |--------------------------------------------------------------------------
        */

        $data['localities'] = isset($data['localities'])
            ? json_encode($data['localities'])
            : $property->localities;

        $data['facilities'] = isset($data['facilities'])
            ? json_encode($data['facilities'])
            : $property->facilities;

        $data['property_areas'] = isset($data['property_areas'])
            ? json_encode($data['property_areas'])
            : $property->property_areas;

        $data['nearby_locations'] = isset($data['nearby_locations'])
            ? json_encode($data['nearby_locations'])
            : $property->nearby_locations;

        $data['schema_markup'] = isset($data['schema_markup'])
            ? json_encode($data['schema_markup'])
            : $property->schema_markup;

        $property->update($data);

        return response()->json([
            'status' => true,
            'message' => 'Property updated successfully.',
            'data' => $property->fresh(),
        ]);
    }

    /**
     * Remove the specified property (Soft Delete).
     */
    public function destroy($id)
    {
        $property = Property::where('property_id', $id)
                            ->where('is_deleted', 0)
                            ->first();

        if (!$property) {
            return response()->json([
                'status' => false,
                'message' => 'Property not found or already deleted.',
            ], 404);
        }

        $property->update([
            'is_deleted' => 1,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Property deleted successfully.',
        ]);
    }



    public function updateFeaturedStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'is_featured' => 'required|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $property = Property::find($id);

        if (!$property) {
            return response()->json([
                'status' => false,
                'message' => 'Property not found.',
            ], 404);
        }

        $property->is_featured = $request->is_featured;
        $property->save();

        return response()->json([
            'status' => true,
            'message' => 'Featured status updated successfully.',
            'data' => [
                'property_id' => $property->property_id,
                'is_featured' => $property->is_featured,
            ],
        ]);
    }



    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'is_active' => 'required|boolean',
        ]);

        $property = Property::find($id);

        if (!$property) {
            return response()->json([
                'status' => false,
                'message' => 'Property not found.',
            ], 404);
        }

        $property->is_active = $request->is_active;
        $property->save();

        return response()->json([
            'status' => true,
            'message' => $property->is_active
                ? 'Property activated successfully.'
                : 'Property deactivated successfully.',
            'data' => $property,
        ]);
    }


    public function activeProperties(Request $request)
    {
        $perPage = $request->get('per_page', 10);

        $query = Property::select(
                'properties.*',
                'states.name as state_name',
                'cities.city as city_name',
                'price_range.from_price',
                'price_range.to_price',
                'property_categories.name as property_category_name'
            )
            ->leftJoin('states', 'properties.state_id', '=', 'states.id')
            ->leftJoin('cities', 'properties.city_id', '=', 'cities.id')
            ->leftJoin('price_range', 'properties.price_range_id', '=', 'price_range.range_id')
            ->leftJoin('property_categories', 'properties.property_category', '=', 'property_categories.id')
            ->where('properties.is_deleted', 0)
            ->where('properties.is_active', 1);

        // Search
        if ($request->filled('search')) {

            $search = trim($request->search);

            $query->where(function ($q) use ($search) {

                $q->where('properties.property_name', 'LIKE', "%{$search}%")
                    ->orWhere('properties.builder_name', 'LIKE', "%{$search}%")
                    ->orWhere('properties.location', 'LIKE', "%{$search}%")
                    ->orWhere('properties.property_type', 'LIKE', "%{$search}%")
                    ->orWhere('properties.property_category', 'LIKE', "%{$search}%")
                    ->orWhere('cities.city', 'LIKE', "%{$search}%")
                    ->orWhere('states.name', 'LIKE', "%{$search}%");
            });
        }

        $properties = $query->orderByDesc('properties.property_id')->paginate($perPage);

        $properties->getCollection()->transform(function ($property) {

            foreach ([
                'localities',
                'facilities',
                'property_areas',
                'nearby_locations',
                'schema_markup',
                'property_image'
            ] as $field) {

                if (is_string($property->$field)) {

                    $decoded = json_decode($property->$field, true);

                    $property->$field = json_last_error() === JSON_ERROR_NONE
                        ? $decoded
                        : [];
                }

                if (is_null($property->$field)) {
                    $property->$field = [];
                }
            }

            $property->property_cover_image_url = $property->property_cover_image
                ? asset('uploads/property/cover/' . $property->property_cover_image)
                : null;

            $property->property_image_urls = collect($property->property_image)
                ->map(function ($image) {
                    return asset('uploads/property/images/' . $image);
                })
                ->values();

            $property->property_pdf_url = $property->property_pdf
                ? asset('uploads/property/pdf/' . $property->property_pdf)
                : null;

            return $property;
        });

        return response()->json([
            'status' => true,
            'message' => 'Active properties fetched successfully.',
            'data' => $properties->items(),
            'pagination' => [
                'current_page' => $properties->currentPage(),
                'last_page'    => $properties->lastPage(),
                'per_page'     => $properties->perPage(),
                'total'        => $properties->total(),
            ],
        ]);
    }


    public function pendingProperties(Request $request)
    {
        $perPage = $request->get('per_page', 10);

        $query = Property::select(
                'properties.*',
                'states.name as state_name',
                'cities.city as city_name',
                'price_range.from_price',
                'price_range.to_price',
                'property_categories.name as property_category_name'
            )
            ->leftJoin('states', 'properties.state_id', '=', 'states.id')
            ->leftJoin('cities', 'properties.city_id', '=', 'cities.id')
            ->leftJoin('price_range', 'properties.price_range_id', '=', 'price_range.range_id')
            ->leftJoin('property_categories', 'properties.property_category', '=', 'property_categories.id')
            ->where('properties.is_deleted', 0)
            ->where('properties.is_active', 0);

        // Search
        if ($request->filled('search')) {
            $search = trim($request->search);

            $query->where(function ($q) use ($search) {
                $q->where('properties.property_name', 'LIKE', "%{$search}%")
                    ->orWhere('properties.builder_name', 'LIKE', "%{$search}%")
                    ->orWhere('properties.location', 'LIKE', "%{$search}%")
                    ->orWhere('properties.property_type', 'LIKE', "%{$search}%")
                    ->orWhere('properties.property_category', 'LIKE', "%{$search}%")
                    ->orWhere('cities.city', 'LIKE', "%{$search}%")
                    ->orWhere('states.name', 'LIKE', "%{$search}%");
            });
        }

        $properties = $query->orderByDesc('properties.property_id')->paginate($perPage);

        $properties->getCollection()->transform(function ($property) {

            foreach ([
                'localities',
                'facilities',
                'property_areas',
                'nearby_locations',
                'schema_markup',
                'property_image'
            ] as $field) {

                if (is_string($property->$field)) {
                    $decoded = json_decode($property->$field, true);

                    $property->$field = json_last_error() === JSON_ERROR_NONE
                        ? $decoded
                        : [];
                }

                if (is_null($property->$field)) {
                    $property->$field = [];
                }
            }

            $property->property_cover_image_url = $property->property_cover_image
                ? asset('uploads/property/cover/' . $property->property_cover_image)
                : null;

            $property->property_image_urls = collect($property->property_image)
                ->map(fn($image) => asset('uploads/property/images/' . $image))
                ->values();

            $property->property_pdf_url = $property->property_pdf
                ? asset('uploads/property/pdf/' . $property->property_pdf)
                : null;

            return $property;
        });

        return response()->json([
            'status' => true,
            'message' => 'Pending properties fetched successfully.',
            'data' => $properties->items(),
            'pagination' => [
                'current_page' => $properties->currentPage(),
                'last_page'    => $properties->lastPage(),
                'per_page'     => $properties->perPage(),
                'total'        => $properties->total(),
            ],
        ]);
    }


    public function propertyCounts()
    {
        $total = Property::where('is_deleted', 0)->count();

        $active = Property::where('is_deleted', 0)
            ->where('is_active', 1)
            ->count();

        $inactive = Property::where('is_deleted', 0)
            ->where('is_active', 0)
            ->count();

        return response()->json([
            'status' => true,
            'message' => 'Property counts fetched successfully.',
            'data' => [
                'total' => $total,
                'active' => $active,
                'inactive' => $inactive,
            ]
        ]);
    }


    public function changeStatus(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'property_id'       => 'required|exists:properties,property_id',
            'is_premium'        => 'required|boolean',
            'is_new'            => 'required|boolean',
            'is_ready_to_move'  => 'required|boolean',
            'is_for_sale'       => 'required|boolean',
            'is_rented'         => 'required|boolean',
            'is_closed'         => 'required|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $property = Property::where('property_id', $request->property_id)->first();

        if (!$property) {
            return response()->json([
                'status' => false,
                'message' => 'Property not found.',
            ], 404);
        }

        $property->update([
            'is_premium'       => $request->boolean('is_premium'),
            'is_new'           => $request->boolean('is_new'),
            'is_ready_to_move' => $request->boolean('is_ready_to_move'),
            'is_for_sale'      => $request->boolean('is_for_sale'),
            'is_rented'        => $request->boolean('is_rented'),
            'is_closed'        => $request->boolean('is_closed'),
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Property category updated successfully.',
            'data' => [
                'property_id' => $property->property_id,
                'is_premium' => $property->is_premium,
                'is_new' => $property->is_new,
                'is_ready_to_move' => $property->is_ready_to_move,
                'is_for_sale' => $property->is_for_sale,
                'is_rented' => $property->is_rented,
                'is_closed' => $property->is_closed,
            ],
        ]);
    }



    public function homeProperties()
    {
        $prepareProperties = function ($query) {

            return $query->latest()
                ->take(8)
                ->get()
                ->map(function ($property) {

                    // Decode JSON fields
                    foreach ([
                        'localities',
                        'facilities',
                        'property_areas',
                        'nearby_locations',
                        'schema_markup',
                        'property_image'
                    ] as $field) {

                        if (is_string($property->$field)) {
                            $decoded = json_decode($property->$field, true);

                            $property->$field = json_last_error() === JSON_ERROR_NONE
                                ? $decoded
                                : [];
                        }

                        if (is_null($property->$field)) {
                            $property->$field = [];
                        }
                    }

                    // Locality names
                    $property->locality_names = [];

                    if (!empty($property->localities)) {
                        $property->locality_names = DB::table('localities')
                            ->whereIn('id', $property->localities)
                            ->pluck('name')
                            ->values();
                    }

                    // Cover image URL
                    $property->property_cover_image_url = $property->property_cover_image
                        ? asset('uploads/property/cover/' . $property->property_cover_image)
                        : null;

                    // Multiple image URLs
                    $property->property_image_urls = collect($property->property_image)
                        ->map(function ($image) {
                            return asset('uploads/property/images/' . $image);
                        })
                        ->values();

                    // PDF URL
                    $property->property_pdf_url = $property->property_pdf
                        ? asset('uploads/property/pdf/' . $property->property_pdf)
                        : null;

                    return $property;
                });
        };

        return response()->json([
            'featured'       => $prepareProperties(Property::where('is_featured', 1)),
            'premium'        => $prepareProperties(Property::where('is_premium', 1)),
            'new_launch'     => $prepareProperties(Property::where('is_new', 1)),
            'ready_to_move'  => $prepareProperties(Property::where('is_ready_to_move', 1)),
            'for_sale'       => $prepareProperties(Property::where('is_for_sale', 1)),
            'rented'         => $prepareProperties(Property::where('is_rented', 1)),
        ]);
    }

    
}