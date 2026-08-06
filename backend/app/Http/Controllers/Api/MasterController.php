<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Country;
use App\Models\State;
use App\Models\City;
use App\Models\PropertyCategory;
use App\Models\PropertyArea;
use App\Models\PropertyType;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Validator;
use App\Models\Amenity;
use App\Models\PriceRange;
use Illuminate\Support\Facades\DB;

class MasterController extends Controller
{
    public function country()
    { 
        $country = Country::get();

        return response()->json([
            'country' => $country
        ], 200);
    }

    public function state(Request $request)
    {
        $query = State::query();

        if ($request->filled('country_id')) {
            $query->where('country_id', $request->country_id);
        }

        $states = $query->get();

        return response()->json([
            'success' => true,
            'states' => $states,
        ], 200);
    }

    public function cities(Request $request)
    {
        $query = City::query();

        if ($request->filled('state_id')) {
            $query->where('state_id', $request->state_id);
        }

        $cities = $query->get();

        return response()->json([
            'success' => true,
            'cities' => $cities,
        ], 200);
    }

     public function propertyType(Request $request)
    {
        $property = PropertyType::all();

        return response()->json([
            'success' => true,
            'property' => $property,
        ]);
    }

    public function propertyCategory(Request $request)
    {
        $query = PropertyCategory::with('propertyType:id,name');

        if ($request->filled('property_type_id')) {
            $query->where('property_type_id', $request->property_type_id);
        }

        $property = $query->orderBy('name')->get();

        return response()->json([
            'success' => true,
            'property' => $property,
        ]);
    }


    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'property_type_id' => 'required|exists:property_type,id',
            'name' => 'required|string|max:255|unique:property_categories,name',
            'status' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $category = PropertyCategory::create([
            'property_type_id' => $request->property_type_id,
            'name' => $request->name,
            'status' => $request->status ?? 1,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Property category created successfully.',
            'data' => $category,
        ], 201);
    }



    public function update(Request $request, $id)
    {
        $category = PropertyCategory::find($id);

        if (!$category) {
            return response()->json([
                'status' => false,
                'message' => 'Property category not found.'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'property_type_id' => 'required|exists:property_type,id',
            'name' => 'required|string|max:255|unique:property_categories,name,' . $id,
            'status' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $category->update([
            'property_type_id' => $request->property_type_id,
            'name' => $request->name,
            'status' => $request->status ?? $category->status,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Property category updated successfully.',
            'data' => $category,
        ], 200);
    }



    public function destroy($id)
    {
        $category = PropertyCategory::find($id);

        if (!$category) {
            return response()->json([
                'status' => false,
                'message' => 'Property category not found.',
            ], 404);
        }

        $category->delete();

        return response()->json([
            'status' => true,
            'message' => 'Property category deleted successfully.',
        ], 200);
    }



    public function propertyAreas(Request $request)
    {
        $query = PropertyArea::with('propertyCategory:id,name');

        if ($request->filled('property_category_id')) {
            $query->where('property_category_id', $request->property_category_id);
        }

        $areas = $query->orderBy('name')->get();

        return response()->json([
            'success' => true,
            'areas' => $areas,
        ]);
    }

    public function storePropertyArea(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'property_category_id' => 'required|exists:property_categories,id',
            'name' => [
                'required',
                'string',
                'max:100',
                Rule::unique('property_areas')
                    ->where(function ($query) use ($request) {
                        return $query->where('property_category_id', $request->property_category_id);
                    }),
            ],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $area = PropertyArea::create([
            'property_category_id' => $request->property_category_id,
            'name' => $request->name,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Property area created successfully.',
            'data' => $area,
        ], 201);
    }


    public function updatePropertyArea(Request $request, $id)
    {
        $area = PropertyArea::find($id);

        if (!$area) {
            return response()->json([
                'success' => false,
                'message' => 'Property area not found.',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'property_category_id' => 'required|exists:property_categories,id',
            'name' => [
                'required',
                'string',
                'max:100',
                Rule::unique('property_areas')
                    ->where(function ($query) use ($request) {
                        return $query->where('property_category_id', $request->property_category_id);
                    })
                    ->ignore($id),
            ],
        ], [
            'name.unique' => 'This property area already exists for the selected property category.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $area->update([
            'property_category_id' => $request->property_category_id,
            'name' => $request->name,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Property area updated successfully.',
            'data' => $area,
        ], 200);
    }


    public function deletePropertyArea($id)
    {
        $area = PropertyArea::findOrFail($id);

        $area->delete();

        return response()->json([
            'success' => true,
            'message' => 'Property area deleted successfully.',
        ], 200);
    }


    public function createAmenities(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('amenities', 'name'),
            ],
        ], [
            'name.required' => 'The amenity name field is required.',
            'name.unique'   => 'The amenity name already exists.',
        ]);

        $amenity = Amenity::create([
            'name' => $validated['name'],
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Amenity created successfully.',
            'data' => $amenity,
        ], 201);
    }

    public function listAmenities(Request $request)
    {
        $perPage = $request->get('per_page', 10);

        $query = Amenity::query();

        // Search by name
        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        $amenities = $query
            ->orderBy('id', 'desc')
            ->paginate($perPage);

        return response()->json([
            'status' => true,
            'message' => 'Amenities fetched successfully.',
            'data' => $amenities,
        ]);
    }


    public function updateAmenities(Request $request, $id)
    {
        $amenity = Amenity::find($id);

        if (!$amenity) {
            return response()->json([
                'status' => false,
                'message' => 'Amenity not found.',
            ], 404);
        }

        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('amenities', 'name')->ignore($amenity->id),
            ],
        ], [
            'name.required' => 'The amenity name field is required.',
            'name.unique'   => 'The amenity name already exists.',
        ]);

        $amenity->update([
            'name' => $validated['name'],
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Amenity updated successfully.',
            'data' => $amenity,
        ]);
    }


    public function destroyAmenities($id)
    {
        $amenity = Amenity::find($id);

        if (!$amenity) {
            return response()->json([
                'status' => false,
                'message' => 'Amenity not found.',
            ], 404);
        }

        $amenity->delete();

        return response()->json([
            'status' => true,
            'message' => 'Amenity deleted successfully.',
        ], 200);
    }


    public function storePriceRange(Request $request)
    {
        $validated = $request->validate([
            'from_price' => 'required|numeric|min:0',
            'to_price'   => 'required|numeric|gt:from_price',
        ]);

        $exists = PriceRange::where('from_price', $validated['from_price'])
            ->where('to_price', $validated['to_price'])
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => [
                    'from_price' => [
                        'This price range already exists.'
                    ]
                ]
            ], 422);
        }

        $priceRange = PriceRange::create($validated);

        return response()->json([
            'status' => true,
            'message' => 'Price range created successfully.',
            'data' => $priceRange,
        ], 201);
    }

    public function priceRangeList(Request $request)
    {
        $perPage = $request->get('per_page', 10);

        $query = PriceRange::query();

        // Search by from_price or to_price
        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('from_price', 'like', "%{$search}%")
                ->orWhere('to_price', 'like', "%{$search}%");
            });
        }

        $priceRanges = $query
            ->orderBy('range_id', 'desc')
            ->paginate($perPage);

        return response()->json([
            'status' => true,
            'message' => 'Price ranges fetched successfully.',
            'data' => $priceRanges,
        ]);
    }



    public function updatePriceRange(Request $request, $id)
    {
        $priceRange = PriceRange::find($id);

        if (!$priceRange) {
            return response()->json([
                'status' => false,
                'message' => 'Price range not found.',
            ], 404);
        }

        $validated = $request->validate([
            'from_price' => 'required|numeric|min:0',
            'to_price'   => 'required|numeric|gt:from_price',
        ], [
            'from_price.required' => 'The from price field is required.',
            'to_price.required'   => 'The to price field is required.',
            'to_price.gt'         => 'The to price must be greater than the from price.',
        ]);

        $exists = PriceRange::where('from_price', $validated['from_price'])
            ->where('to_price', $validated['to_price'])
            ->where('range_id', '!=', $id)
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => [
                    'from_price' => [
                        'This price range already exists.'
                    ]
                ]
            ], 422);
        }

        $priceRange->update([
            'from_price' => $validated['from_price'],
            'to_price'   => $validated['to_price'],
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Price range updated successfully.',
            'data' => $priceRange,
        ]);
    }



    public function deletePriceRange($id)
    {
        $priceRange = PriceRange::find($id);

        if (!$priceRange) {
            return response()->json([
                'status' => false,
                'message' => 'Price range not found.',
            ], 404);
        }

        $priceRange->delete();

        return response()->json([
            'status' => true,
            'message' => 'Price range deleted successfully.',
        ], 200);
    }


 
public function localities(Request $request)
{
    $query = DB::table('localities');

    // Filter by city_id if provided
    if ($request->filled('city_id')) {
        $query->where('city_id', $request->city_id);
    }

    // Optional: Filter by locality id
    if ($request->filled('locality_id')) {
        $query->where('id', $request->locality_id);
    }

    $localities = $query
        ->orderBy('name', 'asc')
        ->get();

    return response()->json([
        'success' => true,
        'localities' => $localities,
    ], 200);
}

}
