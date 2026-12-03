#version 450
layout(location = 0) in vec3 worldPosition;
layout(location = 1) in vec3 worldNormal;
layout(location = 0) out vec4 outColor;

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
    vec3 N = normalize(worldNormal);
    vec3 L = scene.toLight.xyz;
    vec3 V = scene.eye.w > 0.5 ? normalize(scene.eye.xyz - worldPosition) : scene.orthoView.xyz;
    float diffuse = max(dot(N, L), 0.0);
    vec3 halfVector = L + V;
    float highlight = 0.0;
    if (diffuse > 0.0 && dot(halfVector, halfVector) > 1e-8) {
        highlight = pow(max(dot(N, normalize(halfVector)), 0.0), scene.albedo.w);
    }
    vec3 ambient = scene.ambient.rgb * scene.ambient.w * scene.albedo.rgb;
    vec3 reflected = scene.albedo.rgb * diffuse + scene.specular.rgb * scene.specular.w * highlight;
    outColor = vec4(ambient + scene.direct.rgb * scene.direct.w * reflected, 1.0);
}
