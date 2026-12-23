/**
 * Based on:
 * https://github.com/AnalyticalGraphicsInc/3d-tiles-tools/blob/master/samples-generator/lib/Material.js
 */

export default Material

/**
 * A material that is applied to a mesh.
 *
 * @param {Object} [options] An object with the following properties:
 * @param {Array|String} [options.ambient] The ambient color or ambient texture path.
 * @param {Array|String} [options.diffuse] The diffuse color or diffuse texture path.
 * @param {Array|String} [options.emission] The emission color or emission texture path.
 * @param {Array|String} [options.specular] The specular color or specular texture path.
 * @param {Number} [options.shininess=0.0] The specular shininess.
 *
 * @constructor
 */
function Material (options = {}) {
  this.ambient = options.ambient ?? [0.0, 0.0, 0.0, 1.0]
  this.diffuse = options.diffuse ?? [0.5, 0.5, 0.5, 1.0]
  this.emission = options.emission ?? [0.0, 0.0, 0.0, 1.0]
  this.specular = options.specular ?? [0.0, 0.0, 0.0, 1.0]
  this.shininess = options.shininess ?? 0.0
}
