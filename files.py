import os

# Path to search (your folder)
base_path = r"C:\Users\Admin\OneDrive\Desktop\CEP ANU\smart-connect"

# Output file name (saves in same directory as this script)
output_file = "file_list.txt"

with open(output_file, "w", encoding="utf-8") as f:
    for root, dirs, files in os.walk(base_path):
        for file in files:
            # Get the full file path
            full_path = os.path.join(root, file)
            f.write(full_path + "\n")

print(f"✅ All file paths have been written to '{output_file}'")
