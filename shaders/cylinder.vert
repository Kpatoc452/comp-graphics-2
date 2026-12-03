#version 450
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
layout(location = 0) out vec3 worldPosition;
layout(location = 1) out vec3 worldNormal;

layout(std140, set = 0, binding = 0) uniform Scene {
    mat4 model;
    mat4 viewProjection;
    vec4 eye;       // w = 1 for perspective
    vec4 orthoView; // toward the camera, constant for parallel viewing rays
    vec4 toLight;
    vec4 direct;    // RGB and intensity
    vec4 ambient;   // RGB and intensity
    vec4 albedo;    // RGB and specular exponent
    vec4 specular;  // RGB and specular strength
} scene;

void main() {
    vec4 world = scene.model * vec4(position, 1.0);
    worldPosition = world.xyz;
    worldNormal = transpose(inverse(mat3(scene.model))) * normal;
    gl_Position = scene.viewProjection * world;
}
