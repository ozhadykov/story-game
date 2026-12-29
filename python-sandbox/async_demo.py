import asyncio

async def load_room(room_name: str, delay: int):
    print(f"X: Start loading {room_name}")
    await asyncio.sleep(delay)
    print(f"Z: Finished loading {room_name}")

async def main():
    task = asyncio.create_task(load_room("Boss Room", 2))
    await asyncio.sleep(0)
    print("Y: Doing other work while Boss Room loads...")
    await task

asyncio.run(main())