<template>
  <div class="container py-3">
    <!-- Alert -->
    <div v-if="store.alert" class="mb-2">
      <div :class="['alert', store.alert.type === 'success' ? 'alert-success' : 'alert-danger']">
        {{ store.alert.message }}
      </div>
    </div>

    <!-- 搜尋 + 新增 + 刪除 -->
    <div class="d-flex gap-1 mb-2" style="height: auto;">
      <input v-model="store.search" type="text" class="form-control" placeholder="搜尋姓名" />
      <input v-model="newName" type="text" class="form-control" placeholder="姓名" />
      <input v-model="newAge" type="number" class="form-control" placeholder="年齡" />
      <button class="btn btn-primary" @click="store.addRow(newName,newAge)">
        <i class="bi bi-plus-circle me-1"></i> 新增
      </button>
      <button class="btn btn-danger" @click="store.deleteSelected" :disabled="store.selected.length===0">
        <i class="bi bi-trash me-1"></i> 刪除選取
      </button>
    </div>

    <!-- 資料表格 -->
    <div class="table-responsive">
      <table class="table table-sm table-hover table-bordered align-middle">
        <thead class="table-light sticky-top">
          <tr>
            <th style="width:40px;"></th>
            <th @click="store.handleSort('name')" style="cursor:pointer">
              姓名
              <i v-if="store.orderBy==='name'" :class="store.order==='asc'?'bi bi-caret-up-fill':'bi bi-caret-down-fill'"></i>
            </th>
            <th @click="store.handleSort('age')" style="cursor:pointer">
              年齡
              <i v-if="store.orderBy==='age'" :class="store.order==='asc'?'bi bi-caret-up-fill':'bi bi-caret-down-fill'"></i>
            </th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in store.paginatedRows" :key="row.id">
            <td><input type="checkbox" v-model="store.selected" :value="row.id" /></td>
            <td>{{ row.name }}</td>
            <td>{{ row.age }}</td>
            <td>
              <button class="btn btn-sm btn-secondary" @click="store.openEdit(row)">
                <i class="bi bi-pencil-square me-1"></i> 編輯
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 分頁 -->
    <nav>
      <ul class="pagination">
        <li class="page-item" :class="{disabled:store.page===0}">
          <button class="page-link" @click="store.setPage(store.page-1)"><i class="bi bi-arrow-left"></i></button>
        </li>
        <li v-for="n in store.totalPages" :key="n" class="page-item" :class="{active:store.page===n-1}">
          <button class="page-link" @click="store.setPage(n-1)">{{ n }}</button>
        </li>
        <li class="page-item" :class="{disabled:store.page>=store.totalPages-1}">
          <button class="page-link" @click="store.setPage(store.page+1)"><i class="bi bi-arrow-right"></i></button>
        </li>
      </ul>
    </nav>

    <!-- 編輯 Modal -->
    <div class="modal fade" tabindex="-1" :class="{show:store.editRow}" :style="store.editRow ? 'display:block' : 'display:none'">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title"><i class="bi bi-pencil-square me-1"></i> 編輯資料</h5>
            <button type="button" class="btn-close" @click="store.closeEdit"></button>
          </div>
          <div class="modal-body">
            <div v-if="store.editRow" class="mb-2">
              <label class="form-label">姓名</label>
              <input v-model="store.editRow.name" type="text" class="form-control" />
            </div>
            <div v-if="store.editRow" class="mb-2">
              <label class="form-label">年齡</label>
              <input v-model="store.editRow.age" type="number" class="form-control" />
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" @click="store.closeEdit"><i class="bi bi-x-circle me-1"></i> 取消</button>
            <button class="btn btn-primary" @click="store.saveEdit"><i class="bi bi-check-circle me-1"></i> 儲存</button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="store.editRow" class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useUserStore } from "../stores/userStore";

const store = useUserStore();
const newName = ref("");
const newAge = ref("");
</script>
