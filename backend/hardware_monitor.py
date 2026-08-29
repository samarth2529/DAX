import psutil
import time
import asyncio

try:
    import GPUtil
except ImportError:
    GPUtil = None

class SystemMonitor:
    def __init__(self):
        # Initialize psutil cpu_percent by calling it once
        psutil.cpu_percent()
        
        self.last_net_io = psutil.net_io_counters()
        self.last_net_time = time.time()

    def get_metrics(self):
        # CPU
        cpu_usage = psutil.cpu_percent()
        
        # RAM
        ram_info = psutil.virtual_memory()
        ram_usage = ram_info.percent
        
        # Disk (assuming C: on Windows, or /)
        try:
            # Depending on OS, 'C:\\' or '/'
            import os
            path = 'C:\\' if os.name == 'nt' else '/'
            ssd_info = psutil.disk_usage(path)
            ssd_usage = ssd_info.percent
        except Exception:
            ssd_usage = 0

        # Network (calculate Mbps)
        current_net_io = psutil.net_io_counters()
        current_time = time.time()
        time_diff = current_time - self.last_net_time
        
        if time_diff > 0:
            bytes_sent = current_net_io.bytes_sent - self.last_net_io.bytes_sent
            bytes_recv = current_net_io.bytes_recv - self.last_net_io.bytes_recv
            
            # Convert bytes/sec to Mbps (Megabits per second)
            up_mbps = (bytes_sent * 8) / (1024 * 1024 * time_diff)
            down_mbps = (bytes_recv * 8) / (1024 * 1024 * time_diff)
        else:
            up_mbps = 0.0
            down_mbps = 0.0
            
        self.last_net_io = current_net_io
        self.last_net_time = current_time
        
        # GPU
        gpu_usage = 0
        if GPUtil:
            try:
                gpus = GPUtil.getGPUs()
                if gpus:
                    gpu_usage = gpus[0].load * 100 # convert to percentage
            except Exception:
                pass

        return {
            "cpuUsage": cpu_usage,
            "ramUsage": ram_usage,
            "ssdUsage": ssd_usage,
            "networkUp": round(up_mbps, 2),
            "networkDown": round(down_mbps, 2),
            "gpuUsage": round(gpu_usage, 2)
        }

monitor_instance = SystemMonitor()

async def get_system_metrics():
    # Run in executor to avoid blocking event loop with I/O or system calls
    loop = asyncio.get_running_loop()
    metrics = await loop.run_in_executor(None, monitor_instance.get_metrics)
    return metrics
