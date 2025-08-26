import bpy
import os

# --- SETTINGS ---
fbx_file = r"C:\Users\User\Downloads\Telegram Desktop\mainframeCables_14.fbx"
export_dir = r"C:\Users\User\Downloads\Telegram Desktop\exports"
if not os.path.exists(export_dir):
    os.makedirs(export_dir)

# --- TARGET NAMES (groups to export) ---
target_groups = {
    "Opt_24pinEx_e",
    "Opt_888pinEx_e",
    "Opt_88pcipinEx_e",
    "Opt_88epspinEx_e",
    "Opt_68pinEx_e",
    "Opt_48pinEx_e",
    "Opt_8pcipinEx_e",
    "Opt_8epspinEx_e",
    "Opt_44pinEx_e",
    "Opt_6pinEx_e",
    "Opt_4pinEx_e",
    "Opt_24pinFL_e",
      "Opt_888pinFL_e",
      "Opt_886pinFL_e",
      "Opt_88epspinFL_e",
      "Opt_88pcipinFL_e",
      "Opt_48pinFL_e",
      "Opt_8pcipinFL_e",
      "Opt_8epspinFL_e",
      "Opt_6pinFL_e",
      "Opt_4pinFL_e",
      "Opt_sata_e",
      "Opt_molex_e",
}

# --- STEP 1: Clear the scene ---
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# --- STEP 2: Import the FBX ---
bpy.ops.import_scene.fbx(filepath=fbx_file)


# --- Helper: recursively find objects by name ---
def find_objects_recursive(objects, target_names, results):
    for obj in objects:
        if obj.name in target_names:
            results.append(obj)
        if hasattr(obj, "children"):
            find_objects_recursive(obj.children, target_names, results)


# --- STEP 3: Find all matching groups/empties ---
matches = []
find_objects_recursive(bpy.context.scene.objects, target_groups, matches)

print(f"Found {len(matches)} matching groups: {[obj.name for obj in matches]}")


# --- STEP 4: Export each match with its children ---
for obj in matches:
    bpy.ops.object.select_all(action='DESELECT')

    # Select the object and all its children recursively
    def select_with_children(o):
        o.select_set(True)
        for child in o.children:
            select_with_children(child)

    select_with_children(obj)

    bpy.context.view_layer.objects.active = obj

    export_path = os.path.join(export_dir, f"{obj.name}.fbx")
    bpy.ops.export_scene.fbx(
        filepath=export_path,
        use_selection=True,
        apply_unit_scale=True,
        bake_space_transform=True
    )
    print(f"Exported {obj.name} -> {export_path}")
