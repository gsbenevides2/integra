-- One-off, run once when upgrading past 2.7.x, then restart Integra: camera
-- grants move from the camera's old name to its device id, under the resource
-- type "camera", and the old link column goes away. Until then the startup
-- schema sync raises a hint and applies nothing.
BEGIN;
ALTER TYPE auth.resource_type RENAME VALUE 'frigate_camera' TO 'camera';
UPDATE auth.resource_grants g SET "resourceId" = c.id
  FROM cameras.devices c
 WHERE g."resourceType" = 'camera' AND g."resourceId" = c."frigateCamera";
ALTER TABLE cameras.devices DROP COLUMN "frigateCamera";
COMMIT;
